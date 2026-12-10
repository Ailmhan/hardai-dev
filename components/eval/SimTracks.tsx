"use client";

import { useMemo } from "react";
import type { Data, Layout } from "plotly.js";
import LabPlot from "@/components/charts/LabPlot";
import { LOOP_S, TRACKS } from "@/lib/cell/cycle";

function headIndex(u: number) {
  return TRACKS.reduce(
    (best, p, i) => (Math.abs(p.t - u) < Math.abs(TRACKS[best].t - u) ? i : best),
    0,
  );
}

export function SimTracks({ t }: { t: number }) {
  const u = ((t % LOOP_S) + LOOP_S) % LOOP_S;
  const head = headIndex(u);
  const now = TRACKS[head];
  const revision = Math.floor(u * 8);

  const traces3d = useMemo<Data[]>(
    () => [
      {
        type: "scatter3d",
        mode: "lines+markers",
        name: "tcp",
        x: TRACKS.map((p) => p.tcp.x),
        y: TRACKS.map((p) => p.tcp.y),
        z: TRACKS.map((p) => p.tcp.z),
        line: { color: "#6ec8ff", width: 5 },
        marker: { size: 2, color: "#6ec8ff" },
        hovertemplate: "tcp<br>%{x:.3f}, %{y:.3f}, %{z:.3f} m<extra></extra>",
      },
      {
        type: "scatter3d",
        mode: "lines+markers",
        name: "cup",
        x: TRACKS.map((p) => p.cup.x),
        y: TRACKS.map((p) => p.cup.y),
        z: TRACKS.map((p) => p.cup.z),
        line: { color: "#e6a23c", width: 3 },
        marker: { size: 2, color: "#e6a23c" },
        hovertemplate: "cup<br>%{x:.3f}, %{y:.3f}, %{z:.3f} m<extra></extra>",
      },
    ],
    [],
  );

  const play3d: Data[] = [
    ...traces3d,
    {
      type: "scatter3d",
      mode: "markers",
      name: "playhead",
      x: [now.tcp.x],
      y: [now.tcp.y],
      z: [now.tcp.z],
      marker: { size: 6, color: "#f4fbff", line: { color: "#6ec8ff", width: 2 } },
      hoverinfo: "skip",
      showlegend: false,
    },
  ];

  const layout3d: Partial<Layout> = {
    title: { text: "3D view · FK tracks", font: { size: 11, color: "#8b95a3" }, x: 0 },
    margin: { t: 36, r: 0, b: 0, l: 0 },
    showlegend: true,
    scene: {
      aspectmode: "data",
      xaxis: { title: { text: "X (m)" } },
      yaxis: { title: { text: "Y (m)" } },
      zaxis: { title: { text: "Z (m)" } },
    },
  };

  const top: Data[] = [
    {
      type: "scatter",
      mode: "lines",
      name: "tcp",
      x: TRACKS.map((p) => p.tcp.x),
      y: TRACKS.map((p) => p.tcp.y),
      line: { color: "#6ec8ff", width: 2 },
      hovertemplate: "tcp x %{x:.3f} y %{y:.3f}<extra></extra>",
    },
    {
      type: "scatter",
      mode: "lines",
      name: "cup",
      x: TRACKS.map((p) => p.cup.x),
      y: TRACKS.map((p) => p.cup.y),
      line: { color: "#e6a23c", width: 2 },
      hovertemplate: "cup x %{x:.3f} y %{y:.3f}<extra></extra>",
    },
    {
      type: "scatter",
      mode: "markers",
      name: "PICK",
      x: [0.33],
      y: [0.009],
      marker: { size: 12, color: "rgba(0,0,0,0)", line: { color: "#3d8f4a", width: 2 } },
    },
    {
      type: "scatter",
      mode: "markers",
      name: "PLACE",
      x: [0.42],
      y: [0.16],
      marker: { size: 12, symbol: "square-open", color: "#e06b1f" },
    },
    {
      type: "scatter",
      mode: "markers",
      name: "now",
      x: [now.tcp.x],
      y: [now.tcp.y],
      marker: { size: 9, color: "#f4fbff", line: { color: "#6ec8ff", width: 2 } },
      showlegend: false,
    },
  ];

  const joints: Data[] = (
    [
      ["shoulder_pan", "#6ec8ff", "q1 pan"],
      ["shoulder_lift", "#e6a23c", "q2 lift"],
      ["elbow", "#8b7dff", "q3 elbow"],
      ["wrist_1", "#3d8f4a", "q4 wrist"],
    ] as const
  ).map(([k, c, label]) => ({
    type: "scatter",
    mode: "lines",
    name: label,
    x: TRACKS.map((p) => p.t),
    y: TRACKS.map((p) => p.joints[k]),
    line: { color: c, width: 2 },
    hovertemplate: `${label}<br>%{x:.2f} s · %{y:.3f} rad<extra></extra>`,
  }));

  return (
    <div className="evalhud-tracks">
      <div className="evalhud-panel-h">
        <span>Sim tracks · Plotly.js · EE / cup</span>
      </div>
      <div className="evalhud-track-grid">
        <LabPlot data={play3d} layout={layout3d} height={260} revision={revision} />
        <LabPlot
          data={top}
          layout={{
            title: { text: "Top view X–Y", font: { size: 11, color: "#8b95a3" }, x: 0 },
            xaxis: { title: { text: "X (m)" }, scaleanchor: "y", scaleratio: 1 },
            yaxis: { title: { text: "Y (m)" } },
            showlegend: true,
            margin: { t: 36, r: 8, b: 40, l: 48 },
          }}
          height={260}
          revision={revision}
        />
      </div>
      <LabPlot
        data={joints}
        layout={{
          title: {
            text: "Joints vs cycle · rad · not measured",
            font: { size: 11, color: "#8b95a3" },
            x: 0,
          },
          xaxis: { title: { text: "t (s)" }, range: [0, LOOP_S] },
          yaxis: { title: { text: "q (rad)" } },
          shapes: [
            {
              type: "line",
              x0: u,
              x1: u,
              y0: 0,
              y1: 1,
              yref: "paper",
              line: { color: "#ece8e1", width: 1, dash: "dot" },
            },
          ],
          margin: { t: 36, r: 12, b: 40, l: 48 },
        }}
        height={220}
        revision={revision}
      />
      <p className="evalhud-cap">
        Scripted cycle, forward kinematics of the URDF stand-in. Not mocap. Units
        metres in <span className="mono">base_link</span>. Playhead at{" "}
        <span className="mono">
          {now.tcp.x.toFixed(3)}, {now.tcp.y.toFixed(3)}, {now.tcp.z.toFixed(3)}
        </span>{" "}
        m. Orbit the 3D plot.
      </p>
    </div>
  );
}

export function cycleClock(t: number) {
  const u = ((t % LOOP_S) + LOOP_S) % LOOP_S;
  const m = Math.floor(u / 60);
  const s = Math.floor(u % 60);
  const cs = Math.floor((u % 1) * 100);
  return `${m}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}
