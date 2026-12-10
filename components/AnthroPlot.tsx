"use client";

import type { Data } from "plotly.js";
import LabPlot from "@/components/charts/LabPlot";
import { ANTHRO } from "@/lib/anthro";

function chain(name: "rest" | "reach_front" | "reach_down"): { x: number[]; z: number[] } {
  const p = ANTHRO.poses[name];
  const keys = ["shoulder", "elbow", "wrist", "tcp"] as const;
  return {
    x: keys.map((k) => p[k][0]),
    z: keys.map((k) => p[k][2]),
  };
}

export function AnthroPlot() {
  const rest = chain("rest");
  const reach = chain("reach_front");
  const sticks: Data[] = [
    {
      type: "scatter",
      mode: "lines+markers",
      name: "rest",
      x: rest.x,
      y: rest.z,
      line: { color: "#8b95a3", width: 3 },
      marker: { size: 8, color: "#8b95a3" },
    },
    {
      type: "scatter",
      mode: "lines+markers",
      name: "reach (0.35, 0.12, 0.18)",
      x: reach.x,
      y: reach.z,
      line: { color: "#ea580c", width: 3 },
      marker: { size: 8, color: "#ea580c" },
    },
  ];
  const resid: Data[] = [
    {
      type: "scatter",
      mode: "lines+markers",
      name: "front",
      x: ANTHRO.residuals.reach_front.map((_, i) => i + 1),
      y: ANTHRO.residuals.reach_front,
      line: { color: "#ea580c", width: 2 },
    },
    {
      type: "scatter",
      mode: "lines+markers",
      name: "side",
      x: ANTHRO.residuals.reach_side.map((_, i) => i + 1),
      y: ANTHRO.residuals.reach_side,
      line: { color: "#6ec8ff", width: 2 },
    },
  ];
  const heat: Data[] = [
    {
      type: "heatmap",
      x: [...ANTHRO.sagittal.xs],
      y: [...ANTHRO.sagittal.zs],
      z: ANTHRO.sagittal.hit.map((row) => [...row]),
      colorscale: [
        [0, "#0e1216"],
        [1, "#ea580c"],
      ],
      showscale: false,
      hovertemplate: "x %{x:.2f} m<br>z %{y:.2f} m<extra></extra>",
    },
  ];
  return (
    <div>
      <LabPlot
        data={sticks}
        height={320}
        layout={{
          xaxis: { title: { text: "X (m)" }, scaleanchor: "y", scaleratio: 1 },
          yaxis: { title: { text: "Z (m), up" } },
          showlegend: true,
          legend: { orientation: "h", y: 1.12, x: 0 },
          margin: { t: 48, r: 12, b: 48, l: 52 },
        }}
      />
      <LabPlot
        data={resid}
        height={220}
        layout={{
          xaxis: { title: { text: "IK iteration" } },
          yaxis: { title: { text: "‖Δp‖ (m)" }, type: "log" },
          showlegend: true,
          legend: { orientation: "h", y: 1.12, x: 0 },
          margin: { t: 48, r: 12, b: 48, l: 56 },
        }}
      />
      <LabPlot
        data={heat}
        height={280}
        layout={{
          xaxis: { title: { text: "X (m)" } },
          yaxis: { title: { text: "Z (m)" } },
          showlegend: false,
          margin: { t: 24, r: 12, b: 48, l: 52 },
        }}
      />
    </div>
  );
}
