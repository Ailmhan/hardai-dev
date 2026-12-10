"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { useCellCycle } from "@/components/cell/useCellCycle";
import { LOOP_S } from "@/lib/cell/cycle";
import { GYM_SHA, GYM_URL, ROS_SHA, ROS_URL } from "@/lib/eval/series";
import { RealSeries } from "./RealSeries";
import { SimTracks, cycleClock } from "./SimTracks";

const CellCanvas = dynamic(() => import("@/components/cell/CellScene"), {
  ssr: false,
  loading: () => <div className="evalhud-fallback">Loading the cell…</div>,
});

type Props = {
  shareHref?: string;
  kicker?: string;
};

export function EvalHud({
  shareHref = "/work/ros2-perception-target/eval",
  kicker = "ROS-2 JAZZY · EVAL HUD",
}: Props) {
  const { ui, snap, controls } = useCellCycle();
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastT = useRef(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (controls.playing) {
      const p = v.play();
      if (p) p.catch(() => {});
    } else {
      v.pause();
    }
  }, [controls.playing]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !Number.isFinite(v.duration) || v.duration <= 0) return;
    const t = ((ui.t % LOOP_S) + LOOP_S) % LOOP_S;
    const wrapped = lastT.current > t + 0.4;
    lastT.current = t;
    const target = (t / LOOP_S) * v.duration;
    if (wrapped || Math.abs(v.currentTime - target) > 0.45) {
      v.currentTime = target;
    }
    const want = v.duration / LOOP_S;
    if (Number.isFinite(want) && Math.abs(v.playbackRate - want) > 0.05) {
      v.playbackRate = want;
    }
  }, [ui.t]);

  const onReset = () => {
    controls.reset();
    const v = videoRef.current;
    if (v) v.currentTime = 0;
  };

  return (
    <section className="evalhud" aria-label="Pick-cell eval HUD">
      <header className="evalhud-head">
        <div className="evalhud-head-l">
          <span className="evalhud-pill">HardAI</span>
          <span className="evalhud-pill accent">Eval</span>
          <span className="evalhud-kicker">{kicker}</span>
        </div>
        <div className="evalhud-head-r">
          KINEMATIC ATTACH · JPEG REPLAY · NO MOCAP
        </div>
      </header>

      <div className="evalhud-title">
        <div>
          <h2>Pick 7.8 eval</h2>
          <p className="evalhud-lede">
            Dual viewport of a scripted cell. Left is the URDF stand-in. Right is
            an RViz recording of the same graph — not a measured arm, not a lab.
          </p>
        </div>
        <p className="evalhud-lede dim">
          Live numbers are the ROS warm table and the cell-gym place eval. There
          is no marker RMSE. Play/pause drives both panes.
        </p>
      </div>

      <div className="evalhud-dual">
        <div className="evalhud-pane">
          <div className="evalhud-pane-h">
            <span>Scripted 3D · URDF stand-in</span>
            <span className="mono">{ui.state.replaceAll("_", " ")}</span>
          </div>
          <div className="evalhud-stage">
            <CellCanvas snap={snap} cutaway={false} labels={false} state={ui.state} />
            <span className="evalhud-clock">{cycleClock(ui.t)}</span>
          </div>
        </div>
        <div className="evalhud-pane">
          <div className="evalhud-pane-h">
            <span>RViz recording</span>
            <span className="evalhud-warn">No measured cell</span>
          </div>
          <div className="evalhud-stage evalhud-stage-video">
            <video
              ref={videoRef}
              muted
              playsInline
              loop={false}
              poster="/pick-cell.jpg"
              preload="metadata"
              aria-label="RViz pick-cell recording, JPEG replay, not a lab"
            >
              <source src="/pick-cell.mp4" type="video/mp4" />
            </video>
            {!controls.playing && (
              <button
                type="button"
                className="evalhud-play"
                onClick={controls.play}
                aria-label="Play cycle"
              >
                Play
              </button>
            )}
            <span className="evalhud-clock">RViz · JPEG replay</span>
          </div>
        </div>
      </div>

      <div className="evalhud-controls">
        <button type="button" className="evalhud-btn" onClick={controls.toggle} aria-pressed={controls.playing}>
          {controls.playing ? "Pause" : "Play"}
        </button>
        <button type="button" className="evalhud-btn ghost" onClick={onReset}>
          Reset
        </button>
        <button type="button" className="evalhud-btn ghost" onClick={controls.abort}>
          Abort → home
        </button>
        <div className="evalhud-progress" aria-hidden="true">
          <i style={{ width: `${((((ui.t % LOOP_S) + LOOP_S) % LOOP_S) / LOOP_S) * 100}%` }} />
        </div>
        <span className="evalhud-ctrl-meta">
          {Math.round(ui.cycleMs)} ms · {LOOP_S.toFixed(1)} s display loop
        </span>
      </div>

      <div className="evalhud-bottom">
        <SimTracks t={ui.t} />
        <RealSeries />
      </div>

      <footer className="evalhud-foot">
        <span>
          ROS <a href={ROS_URL}>{ROS_SHA}</a>
          {" · "}
          cell-gym <a href={GYM_URL}>{GYM_SHA}</a>
          {" · "}
          <a href={shareHref}>Share this HUD</a>
        </span>
        <span>URDF stand-in · JPEG replay · kinematic attach · no mocap · not a real robot</span>
      </footer>
    </section>
  );
}
