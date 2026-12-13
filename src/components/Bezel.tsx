import type { ReactNode } from "react";
import { BezelScrews } from "./Screw";

function GaugeFace({ id }: { id: string }) {
  const metal = `metal-${id}`;
  const face = `face-${id}`;
  return (
    <>
      <defs>
        <radialGradient id={metal} cx="34%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#9aa3a8" />
          <stop offset="42%" stopColor="#3e464b" />
          <stop offset="100%" stopColor="#15191b" />
        </radialGradient>
        <radialGradient id={face} cx="50%" cy="42%" r="70%">
          <stop offset="0%" stopColor="#2c3134" />
          <stop offset="72%" stopColor="#101314" />
          <stop offset="100%" stopColor="#060707" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="98" fill="#0c0e10" />
      <circle cx="100" cy="100" r="94" fill={`url(#${metal})`} />
      <circle cx="100" cy="100" r="80" fill={`url(#${face})`} stroke="#0a0c0d" strokeWidth="2" />
    </>
  );
}

export function Bezel({ id, face = true, children }: { id: string; face?: boolean; children?: ReactNode }) {
  return (
    <div className="bezel">
      <svg viewBox="0 0 200 200">
        {face && <GaugeFace id={id} />}
        {children}
        <BezelScrews />
      </svg>
    </div>
  );
}
