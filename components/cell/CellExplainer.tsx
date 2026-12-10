"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import { CHART, LOOP_S, MEASURED, MOTION_S, PHASES } from "@/lib/cell/cycle";
import { GRIP_CLOSED, GRIP_OPEN } from "@/lib/cell/kinematics";
import { useCellCycle } from "./useCellCycle";

const CellCanvas = dynamic(() => import("./CellScene"), {
  ssr: false,
  loading: () => <div className="simulab-stage-fallback">Loading the cell…</div>,
});

const TAGS = [
  { c: "#3d8f4a", t: "JPEG" },
  { c: "#c43b2e", t: "YOLO" },
  { c: "#2f6fed", t: "TF" },
  { c: "#e06b1f", t: "IK" },
  { c: "#8a6bb5", t: "ABORT" },
  { c: "#5c5c5c", t: "DIAG" },
];

const BOM = [
  {
    n: "01",
    t: "JPEG replay",
    d: "Not a camera driver. /camera/image_raw from stills. The graph still has to publish camera_info.",
  },
  {
    n: "02",
    t: "YOLOv8n · cup",
    d: "Off-the-shelf COCO weights, class 41 only. Mean inference 28.9 ms (n=9). Not fine-tuned.",
  },
  {
    n: "03",
    t: "Pinhole + table snap",
    d: "Depth is a 10 cm mug prior. PickPolicy then snaps z to the table plane at 0.09 m.",
  },
  {
    n: "04",
    t: "PickPolicy",
    d: "observe / act. Workspace gate, N-frame stability, closed-form IK + XY jitter. No weights.",
  },
  {
    n: "05",
    t: "Abort / diagnostics",
    d: "/cell/abort returns home. /diagnostics counts cycles, ik_fails, aborts. Same channel a learned π would need.",
  },
  {
    n: "06",
    t: "URDF stand-in",
    d: "6-axis primitive arm. No mesh collision, no force, no commissioned cell. RViz and this card share the lengths.",
  },
];

function fmt(n: number, d = 3): string {
  return n.toFixed(d);
}

export function CellExplainer({ shareHref = "/work/ros2-perception-target/cell" }: { shareHref?: string }) {
  const { ui, snap, controls } = useCellCycle();
  const gripPct = useMemo(() => {
    const span = GRIP_OPEN - GRIP_CLOSED;
    return Math.round((1 - (ui.gripper - GRIP_CLOSED) / span) * 100);
  }, [ui.gripper]);

  return (
    <section className="simulab" aria-label="Interactive pick cell">
      <header className="simulab-head">
        <div className="simulab-head-l">
          <span className="simulab-pill">HardAI</span>
          <span className="simulab-pill accent">CellLab</span>
          <span className="simulab-kicker">ROS-2 JAZZY · SYSTEM NOTES</span>
        </div>
        <div className="simulab-head-r">
          PICK CELL · LIVE 3D · {LOOP_S.toFixed(1)} S LOOP
        </div>
      </header>

      <div className="simulab-title">
        <div>
          <h2>Pick 7.8</h2>
          <p className="simulab-tags">
            {TAGS.map((tag) => (
              <span key={tag.t}>
                <i style={{ background: tag.c }} />
                {tag.t}
              </span>
            ))}
          </p>
        </div>
        <p className="simulab-lede">
          How does a JPEG become a grasp the cell can abort?
          <span>
            Detector → pose in <code>base_link</code> → classical PickPolicy
            (FSM + IK). Scripted playback of the measured 7800 ms cycle. Drag to
            orbit.
          </span>
        </p>
      </div>

      <div className="simulab-stage">
        <CellCanvas
          snap={snap}
          cutaway={controls.cutaway}
          labels={controls.labels}
          state={ui.state}
        />
      </div>
      <div className="simulab-stage-bar">
        <button type="button" className="simulab-btn" onClick={controls.toggle} aria-pressed={controls.playing}>
          {controls.playing ? "Pause" : "Play"}
        </button>
        <button type="button" className="simulab-btn ghost" onClick={controls.reset}>
          Reset
        </button>
        <button type="button" className="simulab-btn ghost" onClick={controls.abort}>
          Abort → home
        </button>
        <label className="simulab-check">
          <input
            type="checkbox"
            checked={controls.cutaway}
            onChange={(e) => controls.setCutaway(e.target.checked)}
          />
          Cutaway
        </label>
        <label className="simulab-check">
          <input
            type="checkbox"
            checked={controls.labels}
            onChange={(e) => controls.setLabels(e.target.checked)}
          />
          Labels
        </label>
      </div>

      <div className="simulab-metrics">
        <Metric label="FSM" value={ui.state.replaceAll("_", " ")} hint=" /cell/state" bar="#2f6fed" />
        <Metric
          label="CYCLE"
          value={`${Math.round(ui.cycleMs)}`}
          unit="ms"
          hint={`mean ${MEASURED.cycleMs} · 10/10`}
          bar="#e06b1f"
        />
        <Metric label="POSE X" value={fmt(ui.pose.x)} unit="m" hint="base_link" bar="#3d8f4a" />
        <Metric label="POSE Y" value={fmt(ui.pose.y, 3)} unit="m" hint={ui.snapped ? "table snap" : "pinhole z"} bar="#c43b2e" />
        <Metric
          label="INFER"
          value={fmt(ui.inferenceMs, 1)}
          unit="ms"
          hint="YOLOv8n CPU n=9"
          bar="#8a6bb5"
        />
        <Metric
          label="GRIP"
          value={gripPct > 50 ? "CLOSE" : "OPEN"}
          hint={`${fmt(ui.gripper, 3)} m`}
          bar="#5c5c5c"
        />
      </div>

      <div className="simulab-bottom">
        <div className="simulab-panel">
          <div className="simulab-panel-h">
            <span>TOP VIEW · PICK CYCLE</span>
            <span className="mono">{ui.state}</span>
          </div>
          <div className="simulab-cycle">
            <TopView snapshotState={ui.state} cup={ui.cup} tcp={ui.tcp} />
            <ol className="simulab-phases">
              {PHASES.map((p) => (
                <li key={p.state} className={p.state === ui.state ? "on" : ""}>
                  {p.state.replaceAll("_", " ")}
                </li>
              ))}
            </ol>
          </div>
          <p className="simulab-cap">
            Live: table from above. Green PICK, orange PLACE. Motion is cosine
            joint interpolation, not contact.
          </p>
        </div>
        <div className="simulab-panel">
          <div className="simulab-panel-h">
            <span>TCP HEIGHT · {MOTION_S.toFixed(1)} S MOVES</span>
            <span className="mono">{fmt(ui.tcp.z, 3)} m</span>
          </div>
          <HeightChart t={ui.t} />
          <p className="simulab-cap">
            A detection locks XY; z snaps to 0.09 m. Approach 0.12 m, then grasp,
            lift, place, home. Displayed clock scales the 7.6 s moves to the
            measured 7800 ms.
          </p>
        </div>
      </div>

      <div className="simulab-bom">
        {BOM.map((item) => (
          <div key={item.n}>
            <small>{item.n}</small>
            <strong>{item.t}</strong>
            <p>{item.d}</p>
          </div>
        ))}
      </div>

      <footer className="simulab-foot">
        <span>HARD AI · SYSTEM NOTES · CLASSICAL π · NOT TRAINED</span>
        <span>
          URDF stand-in · JPEG replay · FSM+IK · not a real robot ·{" "}
          <a href={shareHref}>Share this cell</a>
        </span>
      </footer>
    </section>
  );
}

function Metric({
  label,
  value,
  unit,
  hint,
  bar,
}: {
  label: string;
  value: string;
  unit?: string;
  hint: string;
  bar: string;
}) {
  return (
    <div>
      <b>
        {value}
        {unit ? <small>{unit}</small> : null}
      </b>
      <em style={{ borderColor: bar }}>{label}</em>
      <span>{hint}</span>
    </div>
  );
}

function TopView({
  snapshotState,
  cup,
  tcp,
}: {
  snapshotState: string;
  cup: { x: number; y: number };
  tcp: { x: number; y: number };
}) {
  const sx = (x: number) => 20 + ((x - 0.0) / 0.7) * 200;
  const sy = (y: number) => 90 - ((y + 0.23) / 0.46) * 80;
  return (
    <svg viewBox="0 0 240 120" className="simulab-svg" role="img" aria-label="Top view of the table">
      <rect x="18" y="18" width="204" height="84" rx="6" fill="#ece7df" stroke="#d3cdc3" />
      <rect x={sx(0.32) - 72} y={sy(0) - 32} width="144" height="64" rx="3" fill="#ddd6cb" />
      <circle cx={sx(0)} cy={sy(0)} r="10" fill="#6d7278" />
      <circle cx={sx(0.33)} cy={sy(0.009)} r="9" fill="none" stroke="#3d8f4a" strokeWidth="2" />
      <rect x={sx(0.42) - 10} y={sy(0.16) - 10} width="20" height="20" fill="#e06b1f" opacity="0.85" />
      <circle cx={sx(0.2)} cy={sy(0.0)} r="4" fill="#1a1a1a" />
      <circle cx={sx(cup.x)} cy={sy(cup.y)} r="6" fill="#f3efe8" stroke="#b9b1a6" />
      <circle cx={sx(tcp.x)} cy={sy(tcp.y)} r="3" fill="#c43b2e" />
      <text x={sx(0.33)} y={sy(0.009) + 22} textAnchor="middle" fontSize="8" fill="#5c5c5c">
        PICK
      </text>
      <text x={sx(0.42)} y={sy(0.16) + 24} textAnchor="middle" fontSize="8" fill="#5c5c5c">
        PLACE
      </text>
      <title>{snapshotState}</title>
    </svg>
  );
}

function HeightChart({ t }: { t: number }) {
  const w = 320;
  const h = 120;
  const pad = 18;
  const zs = CHART.map((p) => p.z);
  const zMin = Math.min(...zs) - 0.02;
  const zMax = Math.max(...zs) + 0.02;
  const x = (u: number) => pad + (u / LOOP_S) * (w - pad * 2);
  const y = (z: number) => h - pad - ((z - zMin) / (zMax - zMin)) * (h - pad * 2);
  const d = CHART.map((p, i) => `${i === 0 ? "M" : "L"}${x(p.t).toFixed(1)},${y(p.z).toFixed(1)}`).join(" ");
  const playX = x(((t % LOOP_S) + LOOP_S) % LOOP_S);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="simulab-svg" role="img" aria-label="TCP height over the cycle">
      <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} stroke="#d3cdc3" />
      <line x1={pad} y1={pad} x2={pad} y2={h - pad} stroke="#d3cdc3" />
      <path d={d} fill="none" stroke="#e06b1f" strokeWidth="1.8" />
      <line x1={playX} y1={pad} x2={playX} y2={h - pad} stroke="#1a1916" strokeDasharray="2 3" />
      <text x={pad} y={12} fontSize="9" fill="#8a8580">
        z (m)
      </text>
      <text x={w - pad} y={h - 4} textAnchor="end" fontSize="9" fill="#8a8580">
        {LOOP_S.toFixed(1)} s
      </text>
    </svg>
  );
}
