import { Dial } from "./Dial";
import { DIALS } from "../lib/dials";

export function Airspeed({ ias }: { ias: number }) {
  return (
    <div className="gauge" id="g-asi">
      <Dial spec={DIALS.asi} value={ias} />
      <div className="gname">СКОРОСТЬ</div>
    </div>
  );
}
