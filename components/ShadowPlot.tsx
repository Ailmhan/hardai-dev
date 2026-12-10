"use client";

import type { Data } from "plotly.js";
import LabPlot from "@/components/charts/LabPlot";
import { SHADOW } from "@/lib/shadow";

export function ShadowPlot() {
  const data: Data[] = [
    {
      type: "scatter",
      mode: "lines",
      name: "mean fingertip error",
      x: [...SHADOW.t],
      y: SHADOW.mean_err_m.map((v) => v * 1000),
      line: { color: "#ea580c", width: 2.4 },
    },
  ];
  return (
    <LabPlot
      data={data}
      height={240}
      layout={{
        xaxis: { title: { text: "t (s)" } },
        yaxis: { title: { text: "mean fingertip error (mm)" } },
        showlegend: false,
        margin: { t: 24, r: 12, b: 48, l: 56 },
      }}
    />
  );
}
