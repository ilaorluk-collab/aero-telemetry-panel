import { Dial } from "./Dial";
import { DIALS } from "../lib/dials";

export function Variometer({ vy }: { vy: number }) {
  return (
    <div className="gauge" id="g-vario">
      <Dial spec={DIALS.vario} value={vy} />
      <div className="gname">ВАРИОМЕТР</div>
    </div>
  );
}
