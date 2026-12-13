import { Dial } from "./Dial";
import { DIALS } from "../lib/dials";

export function Manifold({ map }: { map: number }) {
  return (
    <div className="gauge" id="g-map">
      <Dial spec={DIALS.map} value={map} />
      <div className="gname">НАДДУВ</div>
    </div>
  );
}
