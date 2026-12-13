import { useState } from "react";
import { Screw } from "./Screw";
import { planeName } from "../lib/telemetry";

export function TopBar({
  mode, statusKind, statusText, type, ny, liveNums, setMode, rememberHost, initialHost
}: {
  mode: "live" | "demo";
  statusKind: string;
  statusText: string;
  type: string;
  ny: number;
  liveNums: boolean;
  setMode: (mode: string) => void;
  rememberHost: (value: string) => void;
  initialHost: string;
}) {
  const [host, setHost] = useState(initialHost);
  return (
    <header className="topbar">
      <Screw />
      <div className="topbar-main">
        <div className="modes" role="group" aria-label="Режим">
          <button type="button" className={mode === "live" ? "on" : ""} onClick={() => setMode("live")}>LIVE</button>
          <button type="button" className={mode === "demo" ? "on" : ""} onClick={() => setMode("demo")}>DEMO</button>
        </div>
        <input
          className="host"
          spellCheck={false}
          aria-label="Адрес прокси"
          value={host}
          onChange={(e) => {
            setHost(e.target.value);
            rememberHost(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
          }}
        />
        <div className="gbox" title="Перегрузка">
          <b>{liveNums ? ny.toFixed(1) : "—"}</b>
          <span>G</span>
        </div>
        <div className={`status ${statusKind}`}>
          <i />
          <span>{statusText}</span>
        </div>
        <div className="plane">{planeName(type)}</div>
      </div>
      <Screw />
    </header>
  );
}
