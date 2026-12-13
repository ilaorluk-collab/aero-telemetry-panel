import type { CSSProperties } from "react";
import type { Flight } from "../lib/telemetry";
import { clamp } from "../lib/geom";

function Bar({ name, value, label, hot, red }: {
  name: string;
  value: number;
  label: string;
  hot?: boolean;
  red: CSSProperties;
}) {
  return (
    <div className={hot ? "bar hot" : "bar"}>
      <div className="bar-scale">
        <div className="bar-red" style={red} />
        <div className="bar-fill" style={{ height: `${value}%` }} />
      </div>
      <div className="bar-name">{name}</div>
      <div className="bar-val">{label}</div>
    </div>
  );
}

export function EngineBars({ shown, fuelLabel }: { shown: Flight; fuelLabel: string }) {
  return (
    <div className="bars">
      <Bar
        name="ТОПЛИВО"
        value={clamp(shown.fuelPct, 0, 100)}
        label={fuelLabel}
        red={{ bottom: 0, height: "18%" }}
      />
      <Bar
        name="ВОДА"
        value={clamp(shown.water / 140, 0, 1) * 100}
        label={`${Math.round(shown.water)}°`}
        hot={shown.water >= 105}
        red={{ top: 0, height: "22%" }}
      />
      <Bar
        name="МАСЛО"
        value={clamp(shown.oil / 140, 0, 1) * 100}
        label={`${Math.round(shown.oil)}°`}
        hot={shown.oil >= 105}
        red={{ top: 0, height: "22%" }}
      />
    </div>
  );
}
