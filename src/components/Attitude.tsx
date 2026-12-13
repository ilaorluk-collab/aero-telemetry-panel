import { Bezel } from "./Bezel";
import { clamp, pt } from "../lib/geom";

const PITCHES = [-30, -20, -10, 10, 20, 30];
const BANK_TICKS = [-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60];

export function Attitude({ bank, pitch }: { bank: number; pitch: number }) {
  const pitchPx = clamp(pitch, -40, 40) * 2.15;
  return (
    <div className="gauge" id="g-agi">
      <Bezel id="agi" face={false}>
        <defs>
          <radialGradient id="metal-agi" cx="34%" cy="28%" r="75%">
            <stop offset="0%" stopColor="#9aa3a8" />
            <stop offset="45%" stopColor="#3e464b" />
            <stop offset="100%" stopColor="#15191b" />
          </radialGradient>
          <clipPath id="clip-agi">
            <circle cx="100" cy="100" r="78" />
          </clipPath>
        </defs>
        <circle cx="100" cy="100" r="98" fill="#0c0e10" />
        <circle cx="100" cy="100" r="94" fill="url(#metal-agi)" />
        <g clipPath="url(#clip-agi)" transform={`rotate(${(-bank).toFixed(2)} 100 100)`}>
          <g transform={`translate(0 ${pitchPx.toFixed(2)})`}>
            <rect x="-200" y="-520" width="600" height="620" fill="#1d4f86" />
            <rect x="-200" y="100" width="600" height="620" fill="#6a4b2c" />
            <rect x="-200" y="98" width="600" height="4" fill="#f4f7ee" />
            {PITCHES.map((p) => {
              const y = 100 - p * 2.15;
              const w = Math.abs(p) === 30 ? 36 : Math.abs(p) === 20 ? 52 : 70;
              return (
                <g key={p}>
                  <line x1={100 - w / 2} y1={y} x2={100 + w / 2} y2={y} stroke="#f4f7ee" strokeWidth="1.6" />
                  {[-1, 1].map((side) => (
                    <text
                      key={side}
                      x={100 + side * (w / 2 + 12)}
                      y={y + 1}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#f4f7ee"
                      fontSize="8"
                      fontFamily="Helvetica Neue, Arial, sans-serif"
                    >
                      {String(Math.abs(p))}
                    </text>
                  ))}
                </g>
              );
            })}
          </g>
        </g>
        <g transform={`rotate(${bank.toFixed(2)} 100 100)`}>
          <polygon points="100,20 106,30 94,30" fill="#f0d15a" />
        </g>
        {BANK_TICKS.map((d) => {
          const inner = d % 30 === 0 ? 84 : 88;
          const [x0, y0] = pt(d, inner);
          const [x1, y1] = pt(d, 92);
          return (
            <line
              key={d}
              x1={x0}
              y1={y0}
              x2={x1}
              y2={y1}
              stroke="#f4f7ee"
              strokeWidth={d === 0 ? 2.4 : 1.3}
            />
          );
        })}
        <g fill="none" stroke="#f0d15a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M52 104 H86 L100 98 L114 104 H148" />
          <path d="M100 98 V112" />
        </g>
        <circle cx="100" cy="100" r="3" fill="#f0d15a" />
        <circle cx="100" cy="100" r="80" fill="none" stroke="#0c0e10" strokeWidth="3" />
      </Bezel>
      <div className="gname">АВИАГОРИЗОНТ</div>
    </div>
  );
}
