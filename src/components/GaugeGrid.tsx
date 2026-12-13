import type { Flight } from "../lib/telemetry";
import { Airspeed } from "./Airspeed";
import { Altimeter } from "./Altimeter";
import { Attitude } from "./Attitude";
import { Compass } from "./Compass";
import { Manifold } from "./Manifold";
import { Rpm } from "./Rpm";
import { TurnSlip } from "./TurnSlip";
import { Variometer } from "./Variometer";

export function GaugeGrid({ shown, old }: { shown: Flight; old: boolean }) {
  return (
    <div className={old ? "gauges old" : "gauges"}>
      <Airspeed ias={shown.tas} />
      <Attitude bank={shown.bank} pitch={shown.pitch} />
      <Altimeter alt={shown.alt} />
      <Rpm rpm={shown.rpm} />
      <TurnSlip incline={shown.incline} />
      <Compass heading={shown.heading} />
      <Variometer vy={shown.vy} />
      <Manifold map={shown.map} />
    </div>
  );
}
