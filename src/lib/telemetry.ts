import { clamp, mod } from "./geom";

export const DEFAULT_HOST = "192.168.31.105:8112";

export type Flight = {
  ias: number;
  alt: number;
  bank: number;
  pitch: number;
  heading: number;
  turn: number;
  rpm: number;
  map: number;
  vy: number;
  ny: number;
  fuelPct: number;
  fuelKg: number;
  oil: number;
  water: number;
  gear: number;
  flaps: number;
  throttle: number;
  afterburner: boolean;
  aos: number;
  aoa: number;
  tas: number;
  ail: number;
  elev: number;
  incline: number;
  clockH: number;
  clockM: number;
  clockS: number;
  type: string;
  valid: boolean;
  horizonOk: boolean;
};

export type Bag = Record<string, unknown> | null | undefined;

export const LERP_KEYS = [
  "ias", "alt", "pitch", "rpm", "map", "vy", "ny", "fuelPct", "oil", "water",
  "gear", "flaps", "throttle", "aos", "aoa", "tas", "ail", "elev", "turn"
] as const;

export type LerpKey = (typeof LERP_KEYS)[number];

export function fresh(): Flight {
  return {
    ias: 0, alt: 0, bank: 0, pitch: 0, heading: 0, turn: 0,
    rpm: 0, map: 0, vy: 0, ny: 1, fuelPct: 0, fuelKg: 0,
    oil: 0, water: 0, gear: 0, flaps: 0, throttle: 0, afterburner: false,
    aos: 0, aoa: 0, tas: 0, ail: 0, elev: 0, incline: 0,
    clockH: 0, clockM: 0, clockS: 0, type: "", valid: false, horizonOk: true
  };
}

export function num(v: unknown, d = NaN) {
  if (typeof v === "number") return Number.isFinite(v) ? v : d;
  if (typeof v === "string" && v.trim() !== "") {
    const n = parseFloat(v.replace(",", "."));
    return Number.isFinite(n) ? n : d;
  }
  return d;
}

export function pick(obj: Bag, keys: string[]) {
  if (!obj) return NaN;
  for (const k of keys) {
    if (obj[k] != null && obj[k] !== "") {
      const n = num(obj[k], NaN);
      if (Number.isFinite(n)) return n;
    }
  }
  return NaN;
}

export function firstFinite(list: number[], d = 0) {
  for (const v of list) if (Number.isFinite(v)) return v;
  return d;
}

const badHorizon = new Set<string>();

export function radToDeg(v: number) {
  return v * 180 / Math.PI;
}

export function horizonOkFor(type: string, aviaRoll: number, bank: number) {
  const key = type || "";
  if (key && badHorizon.has(key)) return false;
  if (Number.isFinite(aviaRoll)) return true;
  if (!Number.isFinite(bank)) return false;
  if (Math.abs(bank) > Math.PI * 1.25) {
    if (key) badHorizon.add(key);
    return false;
  }
  return true;
}

export function horizonDeg(degreesValue: number, radiansValue: number) {
  if (Number.isFinite(degreesValue)) return degreesValue;
  if (Number.isFinite(radiansValue)) return radToDeg(radiansValue);
  return 0;
}

export function planeName(type: string) {
  if (!type) return "НЕТ БОРТА";
  const known: Record<string, string> = {
    yak_1_litvyak: "ЯК-1 · ЛИТВЯК",
    yak_1b: "ЯК-1Б",
    yak_3: "ЯК-3",
    yak_9t: "ЯК-9Т",
    yak_52: "ЯК-52"
  };
  return known[type] || String(type).replaceAll("_", " ").toUpperCase();
}

export function throttleFrom(indVal: number) {
  if (!Number.isFinite(indVal)) return { pct: 0, afterburner: false };
  if (Math.abs(indVal) <= 1) return { pct: clamp(indVal * 100, 0, 100), afterburner: false };
  if (Math.abs(indVal) <= 2) return { pct: clamp(indVal * 100, 0, 100), afterburner: indVal > 1.001 };
  return { pct: clamp(indVal, 0, 100), afterburner: indVal > 100.5 };
}

export function percentFrom(stateVal: number, indVal: number) {
  if (Number.isFinite(stateVal)) return clamp(stateVal, 0, 100);
  if (!Number.isFinite(indVal)) return 0;
  if (Math.abs(indVal) <= 1) return clamp(indVal * 100, 0, 100);
  return clamp(indVal, 0, 100);
}

export function updateClockFromSystem(target: Flight) {
  const d = new Date();
  target.clockH = d.getHours();
  target.clockM = d.getMinutes();
  target.clockS = d.getSeconds() + d.getMilliseconds() / 1000;
}

export function zeroFlight(target: Flight) {
  const clock = { h: target.clockH, m: target.clockM, s: target.clockS };
  Object.assign(target, fresh());
  target.clockH = clock.h;
  target.clockM = clock.m;
  target.clockS = clock.s;
  return "0%";
}

export function ingest(target: Flight, ind: Bag, st: Bag) {
  const indicators = ind || {};
  const state = st || {};
  let fuelLabel = "0%";
  const ias = pick(state, ["IAS, km/h"]);
  target.ias = Number.isFinite(ias) ? ias : firstFinite([num(indicators.speed, NaN)], 0);
  target.tas = firstFinite([pick(state, ["TAS, km/h"])], target.ias);
  const altState = pick(state, ["H, m"]);
  const altInd = num(indicators.altitude_hour, NaN);
  target.alt = Number.isFinite(altState) ? altState : (Number.isFinite(altInd) && Math.abs(altInd) > 20 ? altInd : 0);
  target.vy = firstFinite([pick(state, ["Vy, m/s"])], 0);
  target.ny = firstFinite([pick(state, ["Ny"])], 1);
  target.aoa = firstFinite([pick(state, ["AoA, deg"])], 0);
  target.aos = firstFinite([pick(state, ["AoS, deg"])], 0);
  const rpm = pick(state, ["RPM 1"]);
  target.rpm = Number.isFinite(rpm) ? rpm : firstFinite([num(indicators.rpm, NaN)], 0);
  let mapV = pick(state, ["manifold pressure 1, atm"]);
  if (!Number.isFinite(mapV)) mapV = num(indicators.manifold_pressure, NaN);
  if (Number.isFinite(mapV) && mapV > 3) mapV = mapV / 760;
  target.map = Number.isFinite(mapV) ? mapV : 0;
  target.water = firstFinite([pick(state, ["water temp 1, C"]), num(indicators.water_temperature, NaN)], 0);
  target.oil = firstFinite([pick(state, ["oil temp 1, C"]), num(indicators.oil_temperature, NaN)], 0);
  const mf = pick(state, ["Mfuel, kg"]);
  const mf0 = pick(state, ["Mfuel0, kg"]);
  const indFuel = num(indicators.fuel, NaN);
  if (Number.isFinite(mf) && Number.isFinite(mf0) && mf0 > 0) {
    target.fuelKg = Math.max(0, mf);
    target.fuelPct = clamp(mf / mf0 * 100, 0, 100);
    fuelLabel = `${Math.round(target.fuelPct)}%`;
  } else if (Number.isFinite(indFuel) && indFuel <= 1) {
    target.fuelPct = clamp(indFuel * 100, 0, 100);
    target.fuelKg = NaN;
    fuelLabel = `${Math.round(target.fuelPct)}%`;
  } else if (Number.isFinite(mf)) {
    target.fuelKg = Math.max(0, mf);
    target.fuelPct = clamp(mf / 400 * 100, 0, 100);
    fuelLabel = `${Math.round(mf)} кг`;
  } else if (Number.isFinite(indFuel)) {
    target.fuelKg = indFuel;
    target.fuelPct = clamp(indFuel / 400 * 100, 0, 100);
    fuelLabel = `${Math.round(indFuel)} кг`;
  } else {
    target.fuelKg = 0;
    target.fuelPct = 0;
    fuelLabel = "0%";
  }
  target.gear = percentFrom(pick(state, ["gear, %"]), num(indicators.gears, NaN));
  target.flaps = percentFrom(pick(state, ["flaps, %"]), num(indicators.flaps, NaN));
  const thr = throttleFrom(num(indicators.throttle, NaN));
  target.throttle = thr.pct;
  target.afterburner = thr.afterburner;
  const planeType = typeof indicators.type === "string" ? indicators.type : "";
  const aviaRoll = num(indicators.aviahorizon_roll, NaN);
  const rawBank = num(indicators.bank, NaN);
  target.incline = Number.isFinite(rawBank) ? radToDeg(rawBank) : 0;
  target.horizonOk = horizonOkFor(planeType, aviaRoll, rawBank);
  if (target.horizonOk) {
    target.bank = horizonDeg(aviaRoll, rawBank);
    target.pitch = horizonDeg(num(indicators.aviahorizon_pitch, NaN), num(indicators.pitch, NaN));
  } else {
    target.bank = 0;
    target.pitch = 0;
  }
  const compass = num(indicators.compass, NaN);
  target.heading = Number.isFinite(compass) ? mod(compass, 360) : 0;
  target.turn = firstFinite([num(indicators.turn, NaN)], 0);
  target.ail = firstFinite([num(indicators.stick_ailerons, NaN)], 0);
  target.elev = firstFinite([num(indicators.stick_elevator, NaN)], 0);
  if (Math.abs(target.ail) > 1.2) target.ail = clamp(target.ail / 100, -1, 1);
  if (Math.abs(target.elev) > 1.2) target.elev = clamp(target.elev / 100, -1, 1);
  target.ail = clamp(target.ail, -1, 1);
  target.elev = clamp(target.elev, -1, 1);
  const ch = num(indicators.clock_hour, NaN);
  if (Number.isFinite(ch)) {
    target.clockH = ch;
    target.clockM = firstFinite([num(indicators.clock_min, NaN)], 0);
    target.clockS = firstFinite([num(indicators.clock_sec, NaN)], 0);
  } else updateClockFromSystem(target);
  target.type = planeType;
  target.valid = indicators.valid !== false;
  return fuelLabel;
}

export function demoStep(target: Flight, demoT: number, dt: number) {
  demoT += dt;
  const t = demoT;
  const c = t % 36;
  target.valid = true;
  target.horizonOk = true;
  target.type = "yak_1_litvyak";
  target.bank = Math.sin(t * 0.22) * 28;
  target.pitch = 2.5 + Math.sin(t * 0.16) * 7;
  target.heading = mod(18 + t * 7, 360);
  target.turn = Math.sin(t * 0.22);
  target.aos = Math.sin(t * 0.5) * 7;
  target.aoa = 3.5 + Math.sin(t * 0.2) * 2.4;
  target.rpm = 2520 + Math.sin(t * 0.28) * 110;
  target.map = 1.14 + Math.sin(t * 0.19) * 0.08;
  target.alt = 1520 + Math.sin(t * 0.1) * 220;
  target.vy = Math.cos(t * 0.1) * 5.5;
  target.ias = 330 + Math.sin(t * 0.31) * 36;
  target.ny = 1 + Math.abs(target.bank) / 45 * 1.6;
  target.fuelPct = 22 + 8 * Math.sin(t * 0.07);
  target.fuelKg = 320 * target.fuelPct / 100;
  const fuelLabel = `${Math.round(target.fuelPct)}%`;
  target.oil = 96 + Math.sin(t * 0.05) * 10;
  target.water = 104 + Math.sin(t * 0.04) * 12;
  target.throttle = 68 + Math.sin(t * 0.18) * 18;
  target.afterburner = false;
  target.ail = clamp(target.bank / 40, -1, 1);
  target.elev = clamp(-target.pitch / 20, -1, 1);
  if (c < 16) {
    target.gear = 0;
    target.flaps = 0;
  } else if (c < 21) {
    const k = (c - 16) / 5;
    target.gear = k * 100;
    target.flaps = k * 45;
    target.ias = 260;
  } else if (c < 30) {
    target.gear = 100;
    target.flaps = 45;
    target.ias = 210 + Math.sin(t * 0.8) * 8;
    target.alt = 420 + Math.sin(t * 0.3) * 30;
    target.vy = -3.5;
    target.bank = Math.sin(t * 0.4) * 12;
  } else {
    const k = (c - 30) / 6;
    target.gear = 100 - k * 100;
    target.flaps = 45 - k * 45;
  }
  target.tas = target.ias * 1.1;
  updateClockFromSystem(target);
  return { demoT, fuelLabel };
}
