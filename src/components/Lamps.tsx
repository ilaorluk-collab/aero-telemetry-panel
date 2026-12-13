import type { ReactNode } from "react";
import type { Flight } from "../lib/telemetry";

function Lamp({ on, tone, blink, children }: {
  on?: boolean;
  tone?: "red" | "yellow" | "green";
  blink?: boolean;
  children: ReactNode;
}) {
  const cls = ["lamp"];
  if (tone === "yellow" || tone === "green") cls.push(tone);
  if (on) cls.push("on");
  if (on && blink) cls.push("blink");
  return (
    <div className={cls.join(" ")}>
      <div className="lens" />
      <b>{children}</b>
    </div>
  );
}

type LampState = { on: boolean; tone: "red" | "yellow" | "green"; blink: boolean };

export function Lamps({ shown, armed }: { shown: Flight; armed: boolean }) {
  const gearTransit = armed && shown.gear > 5 && shown.gear < 95;
  let gear: LampState = { on: false, tone: "red", blink: false };
  if (gearTransit) gear = { on: true, tone: "red", blink: true };
  else if (armed && shown.gear >= 95) gear = { on: true, tone: "green", blink: false };

  let water: LampState = { on: false, tone: "red", blink: false };
  if (armed && shown.water >= 115) water = { on: true, tone: "red", blink: true };
  else if (armed && shown.water >= 100) water = { on: true, tone: "yellow", blink: false };

  let oil: LampState = { on: false, tone: "red", blink: false };
  if (armed && shown.oil >= 115) oil = { on: true, tone: "red", blink: true };
  else if (armed && shown.oil >= 95) oil = { on: true, tone: "yellow", blink: false };

  let fuel: LampState = { on: false, tone: "yellow", blink: false };
  if (armed && shown.fuelPct < 12) fuel = { on: true, tone: "yellow", blink: true };
  else if (armed && shown.fuelPct < 28) fuel = { on: true, tone: "yellow", blink: false };

  return (
    <div className="lamps">
      <Lamp {...gear}>ШАССИ</Lamp>
      <Lamp on={armed && shown.flaps > 8} tone="yellow" blink={false}>ЗАКРЫЛКИ</Lamp>
      <Lamp {...water}>ПЕРЕГРЕВ<br />ВОДЫ</Lamp>
      <Lamp {...oil}>ПЕРЕГРЕВ<br />МАСЛА</Lamp>
      <Lamp {...fuel}>МАЛО<br />ТОПЛИВА</Lamp>
    </div>
  );
}
