export function Screw({ x, y, slot = 28 }: { x?: number; y?: number; slot?: number }) {
  if (x == null || y == null) {
    return <i className="screw" aria-hidden="true" />;
  }
  const a = (slot * Math.PI) / 180;
  return (
    <g aria-hidden="true">
      <circle cx={x} cy={y} r="3.3" fill="#9aa3a8" stroke="#1c2124" strokeWidth="0.6" />
      <circle cx={(x - 0.8).toFixed(2)} cy={(y - 0.9).toFixed(2)} r="1" fill="#e4eaee" />
      <line
        x1={(x - Math.sin(a) * 2.1).toFixed(2)}
        y1={(y + Math.cos(a) * 2.1).toFixed(2)}
        x2={(x + Math.sin(a) * 2.1).toFixed(2)}
        y2={(y - Math.cos(a) * 2.1).toFixed(2)}
        stroke="#1c2124"
        strokeWidth="0.7"
      />
    </g>
  );
}

const CORNERS = [
  [24, 24, 20],
  [176, 24, 70],
  [176, 176, 120],
  [24, 176, 160]
];

export function BezelScrews() {
  return CORNERS.map(([x, y, slot]) => <Screw key={`${x}-${y}`} x={x} y={y} slot={slot} />);
}
