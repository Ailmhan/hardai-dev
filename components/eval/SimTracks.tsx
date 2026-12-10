"use client";

import { LOOP_S, TRACKS } from "@/lib/cell/cycle";

function iso(x: number, y: number, z: number) {
  const c = Math.cos(Math.PI / 6);
  const s = Math.sin(Math.PI / 6);
  return { x: (x - y) * c, y: (x + y) * s - z };
}

export function SimTracks({ t }: { t: number }) {
  const u = ((t % LOOP_S) + LOOP_S) % LOOP_S;
  const head = TRACKS.reduce(
    (best, p, i) => (Math.abs(p.t - u) < Math.abs(TRACKS[best].t - u) ? i : best),
    0,
  );
  const now = TRACKS[head];

  return (
    <div className="evalhud-tracks">
      <div className="evalhud-panel-h">
        <span>Sim tracks · EE / cup</span>
        <span className="evalhud-legend">
          <i style={{ background: "#6ec8ff" }} />
          tcp
          <i style={{ background: "#e6a23c" }} />
          cup
          <i style={{ background: "#8b7dff" }} />
          held
        </span>
      </div>
      <div className="evalhud-track-grid">
        <IsoPath u={u} head={head} />
        <TopPath u={u} head={head} />
      </div>
      <JointPoseChart u={u} />
      <p className="evalhud-cap">
        Scripted cycle, forward kinematics of the URDF stand-in. Not mocap. Units
        metres in <span className="mono">base_link</span>. Playhead at{" "}
        <span className="mono">
          {now.tcp.x.toFixed(3)}, {now.tcp.y.toFixed(3)}, {now.tcp.z.toFixed(3)}
        </span>{" "}
        m.
      </p>
    </div>
  );
}

function IsoPath({ u, head }: { u: number; head: number }) {
  const w = 280;
  const h = 168;
  const pad = 28;
  const pts = TRACKS.map((p) => iso(p.tcp.x, p.tcp.y, p.tcp.z));
  const cups = TRACKS.map((p) => iso(p.cup.x, p.cup.y, p.cup.z));
  const all = [...pts, ...cups];
  const xs = all.map((p) => p.x);
  const ys = all.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const sx = (x: number) => pad + ((x - minX) / (maxX - minX || 1)) * (w - pad * 2);
  const sy = (y: number) => h - pad - ((y - minY) / (maxY - minY || 1)) * (h - pad * 2);
  const dTcp = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`)
    .join(" ");
  const dCup = cups
    .map((p, i) => `${i === 0 ? "M" : "L"}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`)
    .join(" ");
  const hx = sx(pts[head].x);
  const hy = sy(pts[head].y);
  const cx = sx(cups[head].x);
  const cy = sy(cups[head].y);
  const ax = iso(0, 0, 0);
  const axX = iso(0.12, 0, 0);
  const axY = iso(0, 0.12, 0);
  const axZ = iso(0, 0, 0.12);
  const origin = { x: 22, y: h - 22 };
  const axScale = 48;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="evalhud-svg" role="img" aria-label="3D sim TCP and cup path">
      <text x="8" y="14" className="evalhud-svg-label">
        3D view
      </text>
      <path d={dCup} fill="none" stroke="#e6a23c" strokeWidth="1.4" opacity="0.55" />
      <path d={dTcp} fill="none" stroke="#6ec8ff" strokeWidth="1.8" />
      <circle cx={cx} cy={cy} r="3.2" fill={TRACKS[head].cup.held ? "#8b7dff" : "#e6a23c"} />
      <circle cx={hx} cy={hy} r="3.6" fill="#f4fbff" stroke="#6ec8ff" strokeWidth="1.2" />
      <line
        x1={origin.x}
        y1={origin.y}
        x2={origin.x + (axX.x - ax.x) * axScale}
        y2={origin.y + (axX.y - ax.y) * axScale}
        stroke="#5a6570"
        strokeWidth="1"
      />
      <line
        x1={origin.x}
        y1={origin.y}
        x2={origin.x + (axY.x - ax.x) * axScale}
        y2={origin.y + (axY.y - ax.y) * axScale}
        stroke="#5a6570"
        strokeWidth="1"
      />
      <line
        x1={origin.x}
        y1={origin.y}
        x2={origin.x + (axZ.x - ax.x) * axScale}
        y2={origin.y + (axZ.y - ax.y) * axScale}
        stroke="#8b7dff"
        strokeWidth="1"
      />
      <text x={origin.x + 28} y={origin.y + 10} className="evalhud-svg-tick">
        X
      </text>
      <text x={origin.x - 14} y={origin.y - 18} className="evalhud-svg-tick">
        Y
      </text>
      <text x={origin.x - 4} y={origin.y - 36} className="evalhud-svg-tick">
        Z
      </text>
      <text x={w - 8} y={h - 6} textAnchor="end" className="evalhud-svg-tick">
        {u.toFixed(2)} s
      </text>
    </svg>
  );
}

function TopPath({ u, head }: { u: number; head: number }) {
  const w = 280;
  const h = 168;
  const pad = 28;
  const xs = TRACKS.flatMap((p) => [p.tcp.x, p.cup.x]);
  const ys = TRACKS.flatMap((p) => [p.tcp.y, p.cup.y]);
  const minX = Math.min(...xs) - 0.04;
  const maxX = Math.max(...xs) + 0.04;
  const minY = Math.min(...ys) - 0.04;
  const maxY = Math.max(...ys) + 0.04;
  const sx = (x: number) => pad + ((x - minX) / (maxX - minX)) * (w - pad * 2);
  const sy = (y: number) => h - pad - ((y - minY) / (maxY - minY)) * (h - pad * 2);
  const dTcp = TRACKS.map(
    (p, i) => `${i === 0 ? "M" : "L"}${sx(p.tcp.x).toFixed(1)},${sy(p.tcp.y).toFixed(1)}`,
  ).join(" ");
  const dCup = TRACKS.map(
    (p, i) => `${i === 0 ? "M" : "L"}${sx(p.cup.x).toFixed(1)},${sy(p.cup.y).toFixed(1)}`,
  ).join(" ");
  const now = TRACKS[head];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="evalhud-svg" role="img" aria-label="Top view X-Y of scripted TCP">
      <text x="8" y="14" className="evalhud-svg-label">
        Top view X–Y
      </text>
      <text x="8" y="28" className="evalhud-svg-tick">
        Y (m)
      </text>
      <path d={dCup} fill="none" stroke="#e6a23c" strokeWidth="1.3" opacity="0.6" />
      <path d={dTcp} fill="none" stroke="#6ec8ff" strokeWidth="1.7" />
      <circle cx={sx(0.33)} cy={sy(0.009)} r="7" fill="none" stroke="#3d8f4a" strokeWidth="1" />
      <rect
        x={sx(0.42) - 6}
        y={sy(0.16) - 6}
        width="12"
        height="12"
        fill="none"
        stroke="#e06b1f"
        strokeWidth="1"
      />
      <circle cx={sx(now.cup.x)} cy={sy(now.cup.y)} r="3" fill="#e6a23c" />
      <circle cx={sx(now.tcp.x)} cy={sy(now.tcp.y)} r="3.4" fill="#f4fbff" stroke="#6ec8ff" />
      <text x={w - 8} y={h - 6} textAnchor="end" className="evalhud-svg-tick">
        X (m)
      </text>
    </svg>
  );
}

function JointPoseChart({ u }: { u: number }) {
  const w = 560;
  const h = 118;
  const padL = 36;
  const padR = 12;
  const padT = 16;
  const padB = 20;
  const keys = [
    { k: "shoulder_pan" as const, c: "#6ec8ff", label: "q1 pan" },
    { k: "shoulder_lift" as const, c: "#e6a23c", label: "q2 lift" },
    { k: "elbow" as const, c: "#8b7dff", label: "q3 elbow" },
    { k: "wrist_1" as const, c: "#3d8f4a", label: "q4 wrist" },
  ];
  const x = (t: number) => padL + (t / LOOP_S) * (w - padL - padR);
  const ranges = Object.fromEntries(
    keys.map((k) => {
      const vs = TRACKS.map((p) => p.joints[k.k]);
      return [k.k, { lo: Math.min(...vs), hi: Math.max(...vs) }];
    }),
  ) as Record<(typeof keys)[number]["k"], { lo: number; hi: number }>;
  const y = (k: (typeof keys)[number]["k"], q: number) => {
    const { lo, hi } = ranges[k];
    const uq = (q - lo) / (hi - lo || 1);
    return padT + (1 - uq) * (h - padT - padB);
  };
  const playX = x(u);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="evalhud-svg evalhud-svg-wide" role="img" aria-label="Scripted joint trajectories">
      <text x="8" y="12" className="evalhud-svg-label">
        Joints vs cycle · each q normalized · not measured
      </text>
      {keys.map((k) => {
        const d = TRACKS.map(
          (p, i) => `${i === 0 ? "M" : "L"}${x(p.t).toFixed(1)},${y(k.k, p.joints[k.k]).toFixed(1)}`,
        ).join(" ");
        return <path key={k.k} d={d} fill="none" stroke={k.c} strokeWidth="1.4" />;
      })}
      <line x1={playX} y1={padT} x2={playX} y2={h - padB} stroke="#ece8e1" strokeDasharray="2 3" opacity="0.7" />
      <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#2a323c" />
      {keys.map((k, i) => (
        <text key={k.k} x={padL + i * 78} y={h - 4} className="evalhud-svg-tick" fill={k.c}>
          {k.label}
        </text>
      ))}
      <text x={w - padR} y={h - 4} textAnchor="end" className="evalhud-svg-tick">
        {LOOP_S.toFixed(1)} s
      </text>
    </svg>
  );
}

export function cycleClock(t: number) {
  const u = ((t % LOOP_S) + LOOP_S) % LOOP_S;
  const m = Math.floor(u / 60);
  const s = Math.floor(u % 60);
  const cs = Math.floor((u % 1) * 100);
  return `${m}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}
