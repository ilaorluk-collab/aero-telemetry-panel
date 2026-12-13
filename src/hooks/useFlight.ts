import { useEffect, useRef, useState } from "react";
import { clamp, lerpAngle } from "../lib/geom";
import {
  DEFAULT_HOST,
  LERP_KEYS,
  demoStep,
  fresh,
  ingest,
  updateClockFromSystem,
  zeroFlight,
  type Flight
} from "../lib/telemetry";

type Mode = "live" | "demo";
type StatusKind = "ok" | "bad" | "wait" | "demo";

type Snap = {
  shown: Flight;
  mode: Mode;
  statusKind: StatusKind;
  statusText: string;
  fuelLabel: string;
  type: string;
  valid: boolean;
  horizonOk: boolean;
};

function loadMode(): Mode {
  return localStorage.getItem("wt-mode") === "demo" ? "demo" : "live";
}

function loadHost() {
  return localStorage.getItem("wt-host") || DEFAULT_HOST;
}

export function useFlight() {
  const targetRef = useRef(fresh());
  const shownRef = useRef(fresh());
  const modeRef = useRef(loadMode());
  const hostRef = useRef(loadHost());
  const fuelRef = useRef("0%");
  const statusRef = useRef<{ kind: StatusKind; text: string }>(modeRef.current === "demo"
    ? { kind: "demo", text: "ДЕМО" }
    : { kind: "wait", text: "ПОИСК" });
  const snappedRef = useRef(false);
  const failsRef = useRef(0);
  const busyRef = useRef(false);
  const demoTRef = useRef(0);

  const [snap, setSnap] = useState<Snap>(() => ({
    shown: fresh(),
    mode: modeRef.current,
    statusKind: statusRef.current.kind,
    statusText: statusRef.current.text,
    fuelLabel: "0%",
    type: "",
    valid: false,
    horizonOk: true
  }));

  const publish = () => {
    const target = targetRef.current;
    setSnap({
      shown: { ...shownRef.current },
      mode: modeRef.current,
      statusKind: statusRef.current.kind,
      statusText: statusRef.current.text,
      fuelLabel: fuelRef.current,
      type: target.type,
      valid: target.valid,
      horizonOk: target.horizonOk
    });
  };

  const setMode = (next: string) => {
    modeRef.current = next === "demo" ? "demo" : "live";
    localStorage.setItem("wt-mode", modeRef.current);
    snappedRef.current = false;
    failsRef.current = 0;
    if (modeRef.current === "demo") {
      statusRef.current = { kind: "demo", text: "ДЕМО" };
    } else {
      fuelRef.current = zeroFlight(targetRef.current);
      statusRef.current = { kind: "wait", text: "ПОИСК" };
    }
    publish();
  };

  const rememberHost = (value: string) => {
    hostRef.current = value.trim();
    localStorage.setItem("wt-host", hostRef.current);
  };

  useEffect(() => {
    let alive = true;
    let last = performance.now();

    const frame = (now: number) => {
      if (!alive) return;
      const dt = clamp((now - last) / 1000, 0, 0.05);
      last = now;
      const target = targetRef.current;
      const shown = shownRef.current;
      if (modeRef.current === "demo") {
        const step = demoStep(target, demoTRef.current, dt);
        demoTRef.current = step.demoT;
        fuelRef.current = step.fuelLabel;
      } else if (!target.valid) {
        updateClockFromSystem(target);
      }
      const k = 1 - Math.exp(-dt * 9);
      if (!snappedRef.current) {
        Object.assign(shown, target);
        snappedRef.current = true;
      } else {
        for (const key of LERP_KEYS) shown[key] = shown[key] + (target[key] - shown[key]) * k;
        const dead = 2.5;
        const rawIncline = target.incline;
        const inclineGoal = Math.abs(rawIncline) <= dead ? 0 : rawIncline - Math.sign(rawIncline) * dead;
        const goingOut = Math.abs(inclineGoal) > Math.abs(shown.incline) + 0.4;
        const inclineRate = goingOut ? 2.6 : 16;
        const inclineK = 1 - Math.exp(-dt * inclineRate);
        shown.incline += (inclineGoal - shown.incline) * inclineK;
        shown.heading = lerpAngle(shown.heading, target.heading, k);
        shown.bank = lerpAngle(shown.bank, target.bank, k);
        shown.clockH = target.clockH;
        shown.clockM = target.clockM;
        shown.clockS = target.clockS;
        shown.fuelKg = target.fuelKg;
        shown.afterburner = target.afterburner;
      }
      publish();
    };

    const baseUrl = () => {
      let h = hostRef.current.trim() || DEFAULT_HOST;
      if (!/^https?:\/\//i.test(h)) h = `http://${h}`;
      return h.replace(/\/$/, "");
    };

    const getJson = async (url: string, signal: AbortSignal): Promise<Record<string, unknown>> => {
      const res = await fetch(url, { signal, cache: "no-store" });
      if (!res.ok) {
        const err = new Error("http") as Error & { status?: number };
        err.status = res.status;
        throw err;
      }
      return res.json() as Promise<Record<string, unknown>>;
    };

    const pollOnce = async () => {
      if (modeRef.current !== "live") return;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 450);
      try {
        const root = baseUrl();
        const [ind, st] = await Promise.all([
          getJson(`${root}/api/indicators`, ctrl.signal),
          getJson(`${root}/api/state`, ctrl.signal)
        ]);
        if (modeRef.current !== "live") return;
        failsRef.current = 0;
        if (ind && ind.valid === false) {
          statusRef.current = { kind: "wait", text: "ОЖИДАНИЕ" };
          fuelRef.current = zeroFlight(targetRef.current);
          snappedRef.current = false;
          return;
        }
        fuelRef.current = ingest(targetRef.current, ind, st);
        statusRef.current = { kind: "ok", text: "СВЯЗЬ" };
      } catch (err: unknown) {
        if (modeRef.current !== "live") return;
        failsRef.current += 1;
        const status = typeof err === "object" && err !== null && "status" in err
          ? (err as { status?: number }).status
          : undefined;
        if (status === 502) statusRef.current = { kind: "bad", text: "НЕТ ИГРЫ" };
        else statusRef.current = { kind: "bad", text: "НЕТ СВЯЗИ" };
      } finally {
        clearTimeout(timer);
      }
    };

    let raf = 0;
    const step = (now: number) => {
      frame(now);
      if (alive) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const poll = setInterval(() => {
      if (modeRef.current !== "live" || busyRef.current || document.hidden) return;
      busyRef.current = true;
      pollOnce().finally(() => { busyRef.current = false; });
    }, 80);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearInterval(poll);
    };
  }, []);

  return { ...snap, host: hostRef.current, setMode, rememberHost };
}
