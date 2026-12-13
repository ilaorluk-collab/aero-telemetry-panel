import { useState } from "react";

const TOGGLES = [
  { id: "ano", label: "АНО", on: false },
  { id: "lights", label: "ФАРЫ", on: false },
  { id: "heat", label: "ОБОГРЕВ", on: true }
];

export function Radio() {
  const [on, setOn] = useState(() => Object.fromEntries(TOGGLES.map((t) => [t.id, t.on])));
  return (
    <div className="radio">
      <div className="row"><span>РАЦИЯ УКВ</span><span>АНТ</span></div>
      <div className="freq">124.00</div>
      <div className="toggles">
        {TOGGLES.map((t) => (
          <button
            key={t.id}
            type="button"
            className={on[t.id] ? "tgl on" : "tgl"}
            onClick={() => setOn((prev) => ({ ...prev, [t.id]: !prev[t.id] }))}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
