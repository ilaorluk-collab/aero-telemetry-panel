import { Dial } from "./Dial";
import { DIALS } from "../lib/dials";

export function Rpm({ rpm }: { rpm: number }) {
  return (
    <div className="gauge" id="g-rpm">
      <Dial spec={DIALS.rpm} value={rpm} />
      <div className="gname">ОБОРОТЫ</div>
    </div>
  );
}
