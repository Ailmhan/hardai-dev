"use client";

import type { Data } from "plotly.js";
import LabPlot from "@/components/charts/LabPlot";
import { LOOP_S, TRACKS } from "@/lib/cell/cycle";

export function SimTracks() {
  const now = TRACKS[0];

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
  ];

  const height: Data[] = [
    {
      type: "scatter",
      mode: "lines",
      name: "tcp z",
      x: TRACKS.map((p) => p.t),
      y: TRACKS.map((p) => p.tcp.z),
      line: { color: "#6ec8ff", width: 2 },
      hovertemplate: "z %{y:.3f} m · %{x:.2f} s<extra></extra>",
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
        />
        <LabPlot
          data={height}
          layout={{
            title: { text: "TCP height vs t", font: { size: 11, color: "#8b95a3" }, x: 0 },
            xaxis: { title: { text: "t (s)" }, range: [0, LOOP_S] },
            yaxis: { title: { text: "z (m)" } },
            showlegend: false,
            margin: { t: 36, r: 8, b: 40, l: 48 },
          }}
          height={260}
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
          margin: { t: 36, r: 12, b: 40, l: 48 },
        }}
        height={220}
      />
      <p className="evalhud-cap">
        Scripted cycle, forward kinematics of the URDF stand-in. Not mocap. Units
        metres in <span className="mono">base_link</span>. Home TCP{" "}
        <span className="mono">
          {now.tcp.x.toFixed(3)}, {now.tcp.y.toFixed(3)}, {now.tcp.z.toFixed(3)}
        </span>{" "}
        m.
      </p>
    </div>
  );
}
