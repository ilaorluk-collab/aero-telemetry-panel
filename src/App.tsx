import { Clock } from "./components/Clock";
import { Controls } from "./components/Controls";
import { EngineBars } from "./components/EngineBars";
import { GaugeGrid } from "./components/GaugeGrid";
import { Lamps } from "./components/Lamps";
import { Radio } from "./components/Radio";
import { Tape } from "./components/Tape";
import { TopBar } from "./components/TopBar";
import { useFlight } from "./hooks/useFlight";

export default function App() {
  const flight = useFlight();
  const { shown, mode, valid } = flight;
  const armed = mode === "demo" || valid;
  const old = armed && flight.horizonOk === false;
  return (
    <div className="app">
      <TopBar
        mode={mode}
        statusKind={flight.statusKind}
        statusText={flight.statusText}
        type={flight.type}
        ny={shown.ny}
        liveNums={armed}
        setMode={flight.setMode}
        rememberHost={flight.rememberHost}
        initialHost={flight.host}
      />
      <div className="panel">
        <aside className="side-left">
          <Lamps shown={shown} armed={armed} />
          <Controls throttle={shown.throttle} afterburner={shown.afterburner} ail={shown.ail} elev={shown.elev} />
        </aside>
        <GaugeGrid shown={shown} old={old} />
        <aside className="side-right">
          <EngineBars shown={shown} fuelLabel={flight.fuelLabel} />
          <Clock hours={shown.clockH} minutes={shown.clockM} seconds={shown.clockS} />
          <Radio />
        </aside>
      </div>
      <Tape shown={shown} fuelLabel={flight.fuelLabel} />
    </div>
  );
}
