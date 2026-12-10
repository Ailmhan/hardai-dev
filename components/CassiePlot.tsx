"use client";

import type { Data } from "plotly.js";
import LabPlot from "@/components/charts/LabPlot";
import { CASSIE } from "@/lib/cassie";

export function CassiePlot() {
  const data: Data[] = [
    {
      type: "scatter",
      mode: "lines",
      name: "PD",
      x: [...CASSIE.t],
      y: [...CASSIE.pelvis_z_pd],
      line: { color: "#ea580c", width: 2.4 },
    },
    {
      type: "scatter",
      mode: "lines",
      name: "zero torque",
      x: [...CASSIE.t],
      y: [...CASSIE.pelvis_z_open],
      line: { color: "#8b95a3", width: 2.4 },
    },
  ];
  return (
    <LabPlot
      data={data}
      height={280}
      layout={{
        xaxis: { title: { text: "t (s)" } },
        yaxis: { title: { text: "pelvis z (m)" } },
        showlegend: true,
        legend: { orientation: "h", y: 1.12, x: 0 },
        margin: { t: 48, r: 12, b: 48, l: 52 },
      }}
    />
  );
}
