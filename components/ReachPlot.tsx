"use client";

import type { Data } from "plotly.js";
import LabPlot from "@/components/charts/LabPlot";
import { REACH } from "@/lib/reach";

export function ReachPlot() {
  const data: Data[] = [
    {
      type: "heatmap",
      x: REACH.xs,
      y: REACH.ys,
      z: REACH.z,
      colorscale: [
        [0, "#0e1216"],
        [1, "#ea580c"],
      ],
      showscale: false,
      hovertemplate: "x %{x:.2f} m<br>y %{y:.2f} m<br>%{z}<extra></extra>",
    },
    {
      type: "scatter",
      mode: "markers",
      name: "trial 2 cup",
      x: [0.33],
      y: [0.009],
      marker: { size: 10, color: "#fafafa", line: { color: "#3d8f4a", width: 2 } },
      hovertemplate: "measured cup<br>0.330, 0.009<extra></extra>",
    },
    {
      type: "scatter",
      mode: "markers",
      name: "PLACE",
      x: [0.42],
      y: [0.16],
      marker: { size: 10, symbol: "square", color: "#e06b1f" },
      hovertemplate: "place pad<extra></extra>",
    },
  ];
  return (
    <LabPlot
      data={data}
      height={360}
      layout={{
        xaxis: {
          title: { text: "X (m)" },
          range: [0.02, 0.72],
          scaleanchor: "y",
          scaleratio: 1,
        },
        yaxis: { title: { text: "Y (m)" }, range: [-0.38, 0.38] },
        showlegend: true,
        legend: { orientation: "h", y: 1.08, x: 0 },
        margin: { t: 48, r: 12, b: 48, l: 48 },
      }}
    />
  );
}
