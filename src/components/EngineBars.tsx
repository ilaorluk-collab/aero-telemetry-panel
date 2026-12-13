import type { ReactNode } from "react";
import { Dial } from "./Dial";
import { DIALS } from "../lib/dials";
import type { Flight } from "../lib/telemetry";

function EngineGauge({ name, value, spec, children }: {
  name: string;
  value: number;
  spec: (typeof DIALS)["fuel"];
  children: ReactNode;
}) {
  return (
    <div className="gauge">
      <Dial spec={spec} value={value} />
      <div className="gname">{name}</div>
      <div className="engine-val">{children}</div>
    </div>
  );
}

export function EngineBars({ shown, fuelLabel }: { shown: Flight; fuelLabel: string }) {
  return (
    <div className="engine">
      <EngineGauge name="ТОПЛИВО" value={shown.fuelPct} spec={DIALS.fuel}>{fuelLabel}</EngineGauge>
      <EngineGauge name="ВОДА" value={shown.water} spec={DIALS.water}>{Math.round(shown.water)}°</EngineGauge>
      <EngineGauge name="МАСЛО" value={shown.oil} spec={DIALS.oil}>{Math.round(shown.oil)}°</EngineGauge>
    </div>
  );
}
