"use client";

import dynamic from "next/dynamic";
import type { Data } from "plotly.js";
import { CellVideoPair } from "@/components/CellVideo";
import { CHART, LOOP_S, MEASURED } from "@/lib/cell/cycle";

const LabPlotLight = dynamic(() => import("@/components/charts/LabPlotLight"), {
  ssr: false,
  loading: () => <div className="labplot-fallback">Loading traces…</div>,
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
    d: "6-axis primitive arm. No mesh collision, no force, no commissioned cell. RViz shares the lengths.",
  },
];

export function CellExplainer({ shareHref = "/work/ros2-perception-target/cell" }: { shareHref?: string }) {
  const heightData: Data[] = [
    {
      type: "scatter",
      mode: "lines",
      name: "tcp z",
      x: CHART.map((p) => p.t),
      y: CHART.map((p) => p.z),
      line: { color: "#e06b1f", width: 2.4 },
      hovertemplate: "%{x:.2f} s<br>z %{y:.3f} m<extra></extra>",
    },
  ];

  return (
    <section className="simulab" aria-label="Pick cell recordings">
      <header className="simulab-head">
        <div className="simulab-head-l">
          <span className="simulab-pill">HardAI</span>
          <span className="simulab-pill accent">CellLab</span>
          <span className="simulab-kicker">ROS-2 JAZZY · SYSTEM NOTES</span>
        </div>
        <div className="simulab-head-r">PICK CELL · RVIZ · {LOOP_S.toFixed(1)} S LOOP</div>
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
            (FSM + IK). Recorded RViz of the measured 7800 ms cycle — not a live
            3D stand-in.
          </span>
        </p>
      </div>

      <CellVideoPair />

      <div className="simulab-metrics">
        <Metric label="CYCLE" value={`${MEASURED.cycleMs}`} unit="ms" hint="10/10 interpolation" bar="#e06b1f" />
        <Metric label="IMAGE→POSE" value="31.5" unit="ms" hint="warm n=10" bar="#2f6fed" />
        <Metric label="YOLO" value="28.9" unit="ms" hint="CPU n=9" bar="#8a6bb5" />
        <Metric label="P / R" value="1.00 / 0.87" hint="30 held-out stills" bar="#3d8f4a" />
        <Metric label="TABLE Z" value="0.09" unit="m" hint="plane snap" bar="#c43b2e" />
        <Metric label="POLICY" value="FSM+IK" hint="not trained" bar="#5c5c5c" />
      </div>

      <div className="simulab-bottom">
        <div className="simulab-panel">
          <div className="simulab-panel-h">
            <span>TCP HEIGHT · SCRIPTED MOVES</span>
            <span className="mono">table 0.09 m</span>
          </div>
          <LabPlotLight
            data={heightData}
            height={180}
            layout={{
              showlegend: false,
              xaxis: { title: { text: "t (s)" }, range: [0, LOOP_S] },
              yaxis: { title: { text: "z (m)" } },
              margin: { t: 16, r: 12, b: 40, l: 48 },
            }}
          />
          <p className="simulab-cap">
            A detection locks XY; z snaps to 0.09 m. Approach 0.12 m, then grasp,
            lift, place, home. Not contact.
          </p>
        </div>
        <div className="simulab-panel">
          <div className="simulab-panel-h">
            <span>WHAT YOU ARE WATCHING</span>
            <span className="mono">mp4 · CDN</span>
          </div>
          <p className="simulab-cap" style={{ marginTop: 0 }}>
            Left: pick-cell.mp4 (141 KB). Right: rviz-demo.mp4 (909 KB). Both sit
            in <code>public/</code> and ship from Vercel’s edge with a one-year
            immutable cache. Native video controls — no WebGL payload.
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
