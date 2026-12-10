"use client";

import dynamic from "next/dynamic";
import { useCellCycle } from "@/components/cell/useCellCycle";

const CellCanvas = dynamic(() => import("@/components/cell/CellScene"), {
  ssr: false,
  loading: () => <div className="home-stage-fallback">Loading cell…</div>,
});

export function HomeStage() {
  const { ui, snap, controls } = useCellCycle();
  return (
    <div className="home-stage">
      <div className="home-stage-view">
        <CellCanvas snap={snap} cutaway={false} labels={false} state={ui.state} />
      </div>
      <div className="home-stage-bar">
        <button type="button" onClick={controls.toggle}>
          {controls.playing ? "Pause" : "Play"}
        </button>
        <button type="button" onClick={controls.abort}>
          Abort → home
        </button>
        <span className="mono">
          {ui.state.replaceAll("_", " ")} · {Math.round(ui.cycleMs)} ms · URDF stand-in, JPEG replay
        </span>
      </div>
    </div>
  );
}
