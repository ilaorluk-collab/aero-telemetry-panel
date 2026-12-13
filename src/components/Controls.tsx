import { clamp } from "../lib/geom";

export function Controls({ throttle, ail, elev }: { throttle: number; ail: number; elev: number }) {
  return (
    <div className="controls">
      <div className="thr">
        <div className="thr-fill" style={{ height: `${clamp(throttle, 0, 100)}%` }} />
        <span>ГАЗ</span>
      </div>
      <div className="stickbox">
        <div
          className="stickdot"
          style={{
            left: `${50 + clamp(ail, -1, 1) * 36}%`,
            top: `${42 - clamp(elev, -1, 1) * 30}%`
          }}
        />
        <span>РУЧКА</span>
      </div>
    </div>
  );
}
