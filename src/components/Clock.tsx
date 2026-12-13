import { Bezel } from "./Bezel";
import { mod, pt } from "../lib/geom";

export function Clock({ hours, minutes, seconds }: { hours: number; minutes: number; seconds: number }) {
  const marks = [];
  for (let i = 0; i < 60; i++) {
    const deg = i * 6;
    const major = i % 5 === 0;
    const [x0, y0] = pt(deg, major ? 64 : 70);
    const [x1, y1] = pt(deg, 78);
    marks.push(
      <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#e7efd2" strokeWidth={major ? 2 : 1} />
    );
  }
  const numbers = [];
  for (let n = 1; n <= 12; n++) {
    const [lx, ly] = pt(n * 30, 50);
    numbers.push(
      <text
        key={n}
        x={lx}
        y={ly}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#e7efd2"
        fontSize="13"
        fontWeight="700"
        fontFamily="Helvetica Neue, Arial, sans-serif"
      >
        {n}
      </text>
    );
  }
  const hourAngle = ((mod(hours, 12) + minutes / 60) / 12) * 360;
  const minAngle = ((minutes + seconds / 60) / 60) * 360;
  const secAngle = (seconds / 60) * 360;
  return (
    <div className="clock-wrap">
      <Bezel id="clock">
        {marks}
        {numbers}
        <g transform={`rotate(${hourAngle.toFixed(2)} 100 100)`}>
          <polygon points="100,58 103,100 100,104 97,100" fill="#f4f7ee" />
        </g>
        <g transform={`rotate(${minAngle.toFixed(2)} 100 100)`}>
          <polygon points="100,30 102.4,100 100,106 97.6,100" fill="#f4f7ee" />
        </g>
        <g transform={`rotate(${secAngle.toFixed(2)} 100 100)`}>
          <line x1="100" y1="36" x2="100" y2="118" stroke="#d83b2e" strokeWidth="1.4" />
        </g>
        <circle cx="100" cy="100" r="4.5" fill="#1b1e20" stroke="#d83b2e" strokeWidth="1.4" />
      </Bezel>
    </div>
  );
}
