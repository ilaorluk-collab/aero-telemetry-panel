import { Bezel } from "./Bezel";
import { pt } from "../lib/geom";

const LETTERS: Record<number, string | undefined> = { 0: "С", 90: "В", 180: "Ю", 270: "З" };

export function Compass({ heading }: { heading: number }) {
  const ticks = [];
  for (let d = 0; d < 360; d += 5) {
    const major = d % 30 === 0;
    const mid = d % 10 === 0;
    const [x0, y0] = pt(d, major ? 60 : mid ? 66 : 70);
    const [x1, y1] = pt(d, 76);
    ticks.push(
      <line key={`t-${d}`} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#e7efd2" strokeWidth={major ? 2 : 1} />
    );
  }
  const labels = [];
  for (let d = 0; d < 360; d += 30) {
    const [lx, ly] = pt(d, 48);
    labels.push(
      <text
        key={`l-${d}`}
        x={lx}
        y={ly}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={LETTERS[d] ? "#f0d15a" : "#e7efd2"}
        fontSize={LETTERS[d] ? 16 : 11}
        fontWeight="800"
        fontFamily="Helvetica Neue, Arial, sans-serif"
      >
        {LETTERS[d] || String(d)}
      </text>
    );
  }
  return (
    <div className="gauge" id="g-compass">
      <Bezel id="compass">
        <g transform={`rotate(${(-heading).toFixed(2)} 100 100)`}>
          <circle cx="100" cy="100" r="78" fill="#121614" />
          {ticks}
          {labels}
        </g>
        <polygon points="100,14 106,28 94,28" fill="#d83b2e" />
        <circle cx="100" cy="100" r="4" fill="#e7efd2" />
      </Bezel>
      <div className="gname">КУРС</div>
    </div>
  );
}
