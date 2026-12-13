import { Bezel } from "./Bezel";
import { clamp, pt } from "../lib/geom";

export function TurnSlip({ incline }: { incline: number }) {
  const tilt = clamp(incline, -45, 45);
  const ticks = [];
  for (let d = -45; d <= 45; d += 5) {
    const major = d % 15 === 0;
    const [x0, y0] = pt(d, major ? 48 : 56);
    const [x1, y1] = pt(d, 70);
    ticks.push(
      <line
        key={d}
        x1={x0}
        y1={y0}
        x2={x1}
        y2={y1}
        stroke="#f4f7ee"
        strokeWidth={major ? 2.2 : 1.2}
        strokeLinecap="round"
      />
    );
  }
  return (
    <div className="gauge" id="g-turn">
      <Bezel id="turn">
        {ticks}
        {[-1, 1].map((side) => {
          const [lx, ly] = pt(side * 45, 34);
          return (
            <text
              key={side}
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#f4f7ee"
              fontSize="13"
              fontWeight="700"
              fontFamily="Helvetica Neue, Arial, sans-serif"
            >
              45
            </text>
          );
        })}
        <g transform={`rotate(${(-tilt).toFixed(2)} 100 100)`}>
          <line x1="100" y1="108" x2="100" y2="34" stroke="#f7f4ea" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="100" cy="108" r="3.2" fill="#f7f4ea" />
        </g>
        <line x1="58" y1="124" x2="142" y2="124" stroke="#8a5a10" strokeWidth="14" strokeLinecap="round" />
        <line x1="62" y1="124" x2="138" y2="124" stroke="#e2a122" strokeWidth="7" strokeLinecap="round" />
        <line x1="100" y1="117" x2="100" y2="131" stroke="#3a2a08" strokeWidth="1.3" />
        <circle
          cx="100"
          cy="124"
          r="5.6"
          fill="#f4efe2"
          stroke="#2a2418"
          strokeWidth="1"
          transform={`translate(${(tilt / 45 * 32).toFixed(2)} 0)`}
        />
      </Bezel>
      <div className="gname">ПОВОРОТ</div>
    </div>
  );
}
