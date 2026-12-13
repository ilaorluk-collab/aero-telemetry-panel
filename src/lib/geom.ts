import type { DialSpec } from "./dials";

export function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}

export function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

export function angDelta(a: number, b: number) {
  return mod(b - a + 180, 360) - 180;
}

export function lerpAngle(a: number, b: number, t: number) {
  return a + angDelta(a, b) * t;
}

export function pt(deg: number, r: number, cx = 100, cy = 100): [number, number] {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
}

export function arcPath(r: number, a0: number, a1: number, cx = 100, cy = 100) {
  const [x0, y0] = pt(a0, r, cx, cy);
  const [x1, y1] = pt(a1, r, cx, cy);
  const delta = mod(a1 - a0, 360);
  const large = delta > 180 ? 1 : 0;
  return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

export function valToDeg(v: number, spec: DialSpec) {
  const t = clamp((v - spec.min) / (spec.max - spec.min), 0, 1);
  return spec.start + ((spec.end - spec.start) * t);
}
