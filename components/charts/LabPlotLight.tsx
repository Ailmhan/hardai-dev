"use client";

import createPlotlyComponent from "react-plotly.js/factory";
import Plotly from "plotly.js-dist-min";
import type { Data, Layout } from "plotly.js";
import { plotlyConfig, plotlyLight } from "./theme";

const Plot = createPlotlyComponent(Plotly);

export default function LabPlotLight({
  data,
  layout,
  height = 180,
}: {
  data: Data[];
  layout?: Partial<Layout>;
  height?: number;
}) {
  return (
    <div className="labplot labplot-light">
      <Plot
        data={data}
        layout={{
          ...plotlyLight,
          ...layout,
          height,
          autosize: true,
          xaxis: { ...plotlyLight.xaxis, ...layout?.xaxis },
          yaxis: { ...plotlyLight.yaxis, ...layout?.yaxis },
          uirevision: "hardai-cell",
        }}
        config={{ ...plotlyConfig }}
        useResizeHandler
        style={{ width: "100%", height }}
      />
    </div>
  );
}
