import { Bezel } from "./Bezel";
import { clamp, pt } from "../lib/geom";

export function Altimeter({ alt }: { alt: number }) {
  const marks = [];
  for (let i = 0; i < 50; i++) {
    const deg = i * 7.2;
    const major = i % 5 === 0;
    const [x0, y0] = pt(deg, major ? 64 : 71);
    const [x1, y1] = pt(deg, 78);
    marks.push(
      <line key={`t-${i}`} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#e7efd2" strokeWidth={major ? 2 : 1} />
    );
    if (major && i !== 25) {
      const [lx, ly] = pt(deg, 52);
      marks.push(
        <text
          key={`l-${i}`}
          x={lx}
          y={ly}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#e7efd2"
          fontSize="15"
          fontWeight="700"
          fontFamily="Helvetica Neue, Arial, sans-serif"
        >
          {String(i / 5)}
        </text>
      );
    }
  }
  const altInt = Math.round(clamp(alt, -9999, 99999));
  const digits = (altInt < 0 ? "-" : "") + String(Math.abs(altInt)).padStart(5, "0");
  return (
    <div className="gauge" id="g-alt">
      <Bezel id="alt">
        {marks}
        <text x="100" y="78" textAnchor="middle" fill="#c5d2a4" fontSize="10" fontFamily="Helvetica Neue, Arial, sans-serif">
          М · 1000
        </text>
        <g transform={`rotate(${(alt / 1000 * 360).toFixed(2)} 100 100)`}>
          <polygon points="100,22 102.4,100 100,108 97.6,100" fill="#f4f7ee" />
        </g>
        <g transform={`rotate(${(alt / 10000 * 360).toFixed(2)} 100 100)`}>
          <polygon points="100,48 105.5,100 100,108 94.5,100" fill="#f0d15a" />
        </g>
        <circle cx="100" cy="100" r="6.5" fill="#1b1e20" stroke="#d7e0c8" strokeWidth="1.5" />
        <rect x="72" y="108" width="56" height="16" rx="2" fill="#070908" stroke="#334038" />
        <text
          x="100"
          y="116"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#d7f0b0"
          fontSize="13"
          fontFamily="ui-monospace, Menlo, monospace"
          fontWeight="700"
        >
          {digits}
        </text>
      </Bezel>
      <div className="gname">ВЫСОТА</div>
    </div>
  );
}
