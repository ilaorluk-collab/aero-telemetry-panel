import { Bezel } from "./Bezel";
import type { DialSpec } from "../lib/dials";
import { arcPath, pt, valToDeg } from "../lib/geom";

export function Dial({ spec, value, readout }: { spec: DialSpec; value: number; readout?: string }) {
  const steps = Math.round((spec.max - spec.min) / spec.minor);
  const ticks = [];
  for (let i = 0; i <= steps; i++) {
    const v = spec.min + i * spec.minor;
    const deg = valToDeg(v, spec);
    const major = Math.abs(v / spec.major - Math.round(v / spec.major)) < 0.001;
    const [x0, y0] = pt(deg, major ? 66 : 71);
    const [x1, y1] = pt(deg, 78);
    ticks.push(
      <line
        key={`t-${i}`}
        x1={x0}
        y1={y0}
        x2={x1}
        y2={y1}
        stroke="#e7efd2"
        strokeWidth={major ? 2 : 1}
        strokeLinecap="round"
      />
    );
    if (major) {
      const [lx, ly] = pt(deg, 54);
      ticks.push(
        <text
          key={`l-${i}`}
          x={lx}
          y={ly}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#e7efd2"
          fontSize={spec.font || 13}
          fontFamily="Helvetica Neue, Arial, sans-serif"
          fontWeight="700"
        >
          {spec.label(v)}
        </text>
      );
    }
  }
  const deg = valToDeg(value, spec);
  let mark = null;
  if (spec.mark) {
    const md = valToDeg(spec.mark, spec);
    const [x0, y0] = pt(md, 62);
    const [x1, y1] = pt(md, 78);
    mark = <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#f0d15a" strokeWidth="2.4" />;
  }
  return (
    <Bezel id={spec.id}>
      <g>{ticks}</g>
      {spec.red && (
        <path
          d={arcPath(74, valToDeg(spec.red[0], spec), valToDeg(spec.red[1], spec))}
          fill="none"
          stroke="#d83b2e"
          strokeWidth="4"
          strokeLinecap="round"
        />
      )}
      {mark}
      {spec.unit && (
        <text
          x="100"
          y="122"
          textAnchor="middle"
          fill="#c5d2a4"
          fontSize="11"
          fontFamily="Helvetica Neue, Arial, sans-serif"
          letterSpacing="1"
        >
          {spec.unit}
        </text>
      )}
      <g transform={`rotate(${deg.toFixed(2)} 100 100)`}>
        <polygon points="100,24 103.2,100 100,112 96.8,100" fill="#f4f7ee" />
        <polygon points="97.2,100 100,112 102.8,100 100,128" fill="#d5dcc8" />
      </g>
      <circle cx="100" cy="100" r="6.5" fill="#1b1e20" stroke="#d7e0c8" strokeWidth="1.5" />
      {readout != null && (
        <>
          <rect x="62" y="146" width="76" height="16" rx="2" fill="#070908" stroke="#334038" />
          <text
            x="100"
            y="154"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#d7f0b0"
            fontSize="13"
            fontFamily="ui-monospace, Menlo, monospace"
            fontWeight="700"
          >
            {readout}
          </text>
        </>
      )}
    </Bezel>
  );
}
