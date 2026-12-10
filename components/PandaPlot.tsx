"use client";

import type { Data } from "plotly.js";
import LabPlot from "@/components/charts/LabPlot";
import { PANDA } from "@/lib/panda";

export function PandaPlot() {
  const z: Data[] = [
    {
      type: "scatter",
      mode: "lines",
      name: "hand z, no collision",
      x: [...PANDA.open.t],
      y: [...PANDA.open.z_m],
      line: { color: "#8b95a3", width: 2.4 },
    },
    {
      type: "scatter",
      mode: "lines",
      name: "hand z, collision limit",
      x: [...PANDA.collision.t],
      y: [...PANDA.collision.z_m],
      line: { color: "#ea580c", width: 2.4 },
    },
    {
      type: "scatter",
      mode: "lines",
      name: "table top",
      x: [PANDA.open.t[0], PANDA.open.t[PANDA.open.t.length - 1]],
      y: [PANDA.table_top_z_m, PANDA.table_top_z_m],
      line: { color: "#a1a1aa", width: 1, dash: "dot" },
    },
  ];
  const dist: Data[] = [
    {
      type: "scatter",
      mode: "lines",
      name: "no collision",
      x: [...PANDA.open.t],
      y: [...PANDA.open.table_dist_m],
      line: { color: "#8b95a3", width: 2.4 },
    },
    {
      type: "scatter",
      mode: "lines",
      name: "collision limit",
      x: [...PANDA.collision.t],
      y: [...PANDA.collision.table_dist_m],
      line: { color: "#ea580c", width: 2.4 },
    },
  ];
  const err: Data[] = [
    {
      type: "scatter",
      mode: "lines",
      name: "no collision",
      x: [...PANDA.open.t],
      y: PANDA.open.err_m.map((v) => v * 1000),
      line: { color: "#8b95a3", width: 2.4 },
    },
    {
      type: "scatter",
      mode: "lines",
      name: "collision limit",
      x: [...PANDA.collision.t],
      y: PANDA.collision.err_m.map((v) => v * 1000),
      line: { color: "#ea580c", width: 2.4 },
    },
  ];
  return (
    <div>
      <LabPlot
        data={z}
        height={260}
        layout={{
          xaxis: { title: { text: "t (s)" } },
          yaxis: { title: { text: "hand z (m)" } },
          showlegend: true,
          legend: { orientation: "h", y: 1.14, x: 0 },
          margin: { t: 48, r: 12, b: 48, l: 56 },
        }}
      />
      <LabPlot
        data={dist}
        height={240}
        layout={{
          xaxis: { title: { text: "t (s)" } },
          yaxis: { title: { text: "min hand–table distance (m)" } },
          showlegend: true,
          legend: { orientation: "h", y: 1.14, x: 0 },
          margin: { t: 48, r: 12, b: 48, l: 56 },
        }}
      />
      <LabPlot
        data={err}
        height={240}
        layout={{
          xaxis: { title: { text: "t (s)" } },
          yaxis: { title: { text: "tracking error (mm)" } },
          showlegend: true,
          legend: { orientation: "h", y: 1.14, x: 0 },
          margin: { t: 48, r: 12, b: 48, l: 56 },
        }}
      />
    </div>
  );
}
