"use client";

import {
  MEASURED_ROS,
  PLACE_BARS,
  PPO_RETURN,
  PPO_SUMMARY,
  WARM_TRIALS,
} from "@/lib/eval/series";

export function RealSeries() {
  return (
    <div className="evalhud-real">
      <div className="evalhud-panel-h">
        <span>Real series · not marker error</span>
        <span className="evalhud-legend">
          <i style={{ background: "#6ec8ff" }} />
          PPO return
          <i style={{ background: "#e6a23c" }} />
          e2e ms
          <i style={{ background: "#8b7dff" }} />
          pose z
        </span>
      </div>
      <div className="evalhud-real-split">
        <div>
          <PpoChart />
          <WarmChart />
          <WarmXy />
        </div>
        <NowStack />
      </div>
      <PlaceBars />
      <p className="evalhud-cap">
        No mocap, no RMSE-vs-arm. PPO curve from cell-gym Monitor CSVs (1686
        episodes). Pose and latency from the ROS warm table (n=10). Place bars:
        same MuJoCo plant, kinematic attach.
      </p>
    </div>
  );
}

function PpoChart() {
  const w = 360;
  const h = 128;
  const padL = 36;
  const padR = 8;
  const padT = 16;
  const padB = 18;
  const xs = PPO_RETURN.map((p) => p.steps);
  const ys = PPO_RETURN.map((p) => p.r);
  const minX = 0;
  const maxX = 400000;
  const minY = Math.min(...ys) - 20;
  const maxY = Math.max(...ys) + 20;
  const x = (s: number) => padL + ((s - minX) / (maxX - minX)) * (w - padL - padR);
  const y = (r: number) => padT + (1 - (r - minY) / (maxY - minY)) * (h - padT - padB);
  const d = PPO_RETURN.map(
    (p, i) => `${i === 0 ? "M" : "L"}${x(p.steps).toFixed(1)},${y(p.r).toFixed(1)}`,
  ).join(" ");
  const zero = y(0);
  const last = PPO_RETURN[PPO_RETURN.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="evalhud-svg" role="img" aria-label="PPO dense return vs steps">
      <text x="8" y="12" className="evalhud-svg-label">
        PPO return · 400k CPU steps
      </text>
      <line x1={padL} y1={zero} x2={w - padR} y2={zero} stroke="#2a323c" />
      <path d={d} fill="none" stroke="#6ec8ff" strokeWidth="1.7" />
      <circle cx={x(last.steps)} cy={y(last.r)} r="2.6" fill="#6ec8ff" />
      <text x={padL} y={padT + 2} className="evalhud-svg-tick">
        {Math.round(maxY)}
      </text>
      <text x={padL} y={h - padB + 2} className="evalhud-svg-tick">
        {Math.round(minY)}
      </text>
      <text x={w - padR} y={h - 4} textAnchor="end" className="evalhud-svg-tick">
        400k
      </text>
      <text x={padL + 4} y={h - 4} className="evalhud-svg-tick">
        {PPO_SUMMARY.firstReturn} → {PPO_SUMMARY.lastReturn}
      </text>
    </svg>
  );
}

function WarmChart() {
  const w = 360;
  const h = 100;
  const padL = 36;
  const padR = 8;
  const padT = 16;
  const padB = 16;
  const n = WARM_TRIALS.length;
  const x = (i: number) => padL + (i / (n - 1)) * (w - padL - padR);
  const zMin = 0.24;
  const zMax = 0.34;
  const yz = (z: number) => padT + (1 - (z - zMin) / (zMax - zMin)) * (h - padT - padB);
  const msMin = 24;
  const msMax = 42;
  const yms = (ms: number) => padT + (1 - (ms - msMin) / (msMax - msMin)) * (h - padT - padB);
  const dZ = WARM_TRIALS.map(
    (p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${yz(p.z).toFixed(1)}`,
  ).join(" ");
  const dMs = WARM_TRIALS.map(
    (p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${yms(p.e2eMs).toFixed(1)}`,
  ).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="evalhud-svg" role="img" aria-label="Warm table pose and latency">
      <text x="8" y="12" className="evalhud-svg-label">
        Warm table · pose z (m) + e2e (ms)
      </text>
      <path d={dZ} fill="none" stroke="#8b7dff" strokeWidth="1.5" />
      <path d={dMs} fill="none" stroke="#e6a23c" strokeWidth="1.5" />
      {WARM_TRIALS.map((p, i) => (
        <circle key={p.trial} cx={x(i)} cy={yz(p.z)} r="2" fill="#8b7dff" />
      ))}
      <text x={w - padR} y={h - 4} textAnchor="end" className="evalhud-svg-tick">
        trial 1–10
      </text>
      <text x={padL} y={h - 4} className="evalhud-svg-tick">
        purple z · orange image→pose ms
      </text>
    </svg>
  );
}

function WarmXy() {
  const w = 360;
  const h = 88;
  const pad = 22;
  const xs = WARM_TRIALS.map((p) => p.x);
  const ys = WARM_TRIALS.map((p) => p.y);
  const minX = Math.min(...xs) - 0.02;
  const maxX = Math.max(...xs) + 0.02;
  const minY = Math.min(...ys) - 0.02;
  const maxY = Math.max(...ys) + 0.02;
  const sx = (x: number) => pad + ((x - minX) / (maxX - minX)) * (w - pad * 2);
  const sy = (y: number) => h - pad - ((y - minY) / (maxY - minY)) * (h - pad * 2);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="evalhud-svg" role="img" aria-label="Warm table pose XY">
      <text x="8" y="12" className="evalhud-svg-label">
        Warm pose X–Y · 10 stills, not mocap
      </text>
      {WARM_TRIALS.map((p) => (
        <circle key={p.trial} cx={sx(p.x)} cy={sy(p.y)} r="3.2" fill="#3d8f4a" opacity="0.9" />
      ))}
      <circle cx={sx(0.33)} cy={sy(0.009)} r="6" fill="none" stroke="#e6a23c" strokeWidth="1.2" />
      <text x={w - 8} y={h - 4} textAnchor="end" className="evalhud-svg-tick">
        orange = trial 2 (cycle pick)
      </text>
    </svg>
  );
}

function PlaceBars() {
  return (
    <div className="evalhud-bars" aria-label="Classical versus PPO place success">
      {PLACE_BARS.map((b) => (
        <div key={b.id} className="evalhud-bar">
          <div className="evalhud-bar-meta">
            <strong>{b.label}</strong>
            <span>
              {b.place}/{b.n}
            </span>
          </div>
          <div className="evalhud-bar-track">
            <i style={{ width: `${(b.place / b.n) * 100}%` }} data-id={b.id} />
          </div>
          <em>{b.note}</em>
        </div>
      ))}
    </div>
  );
}

function NowStack() {
  return (
    <aside className="evalhud-now" aria-label="Measured numbers we actually have">
      <div>
        <em>Place now</em>
        <b>19/20</b>
        <span>classical · same plant</span>
      </div>
      <div>
        <em>PPO place</em>
        <b className="mute">0/20</b>
        <span>did not open on the pad</span>
      </div>
      <div>
        <em>Cycle</em>
        <b>
          {MEASURED_ROS.cycleMs}
          <small>ms</small>
        </b>
        <span>ROS 10/10 scripted</span>
      </div>
      <div>
        <em>Image → pose</em>
        <b>
          {MEASURED_ROS.imageToPoseMs}
          <small>ms</small>
        </b>
        <span>warm n=10</span>
      </div>
      <div>
        <em>P / R</em>
        <b>1.00/0.87</b>
        <span>30 held-out stills</span>
      </div>
    </aside>
  );
}
