import type { Flight } from "../lib/telemetry";
import { Screw } from "./Screw";
import { mod } from "../lib/geom";

export function Tape({ shown, fuelLabel }: { shown: Flight; fuelLabel: string }) {
  const hdg = Math.round(mod(shown.heading, 360));
  const cells = [
    ["СКОРОСТЬ", `${Math.round(shown.ias)} км/ч`],
    ["ВЫСОТА", `${Math.round(shown.alt)} м`],
    ["КУРС", `${String(hdg).padStart(3, "0")}°`],
    ["ВЕРТИК", `${shown.vy >= 0 ? "+" : ""}${shown.vy.toFixed(1)}`],
    ["ПЕРЕГР", shown.ny.toFixed(1)],
    ["УА", `${shown.aoa.toFixed(1)}°`],
    ["ОБ/МИН", String(Math.round(shown.rpm))],
    ["НАДДУВ", shown.map.toFixed(2)],
    ["ТОПЛИВО", fuelLabel]
  ];
  return (
    <footer className="tape">
      <Screw />
      <div className="tape-row">
        {cells.map(([name, value]) => (
          <div key={name}><span>{name}</span><b>{value}</b></div>
        ))}
      </div>
      <Screw />
    </footer>
  );
}
