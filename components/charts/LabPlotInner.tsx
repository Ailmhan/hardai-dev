"use client";

import createPlotlyComponent from "react-plotly.js/factory";
import Plotly from "plotly.js-dist-min";
import type { Config, Data, Layout } from "plotly.js";
import { plotlyConfig, plotlyDark } from "./theme";

const Plot = createPlotlyComponent(Plotly);

type Props = {
  data: Data[];
  layout?: Partial<Layout>;
  config?: Partial<Config>;
  height?: number;
  className?: string;
  revision?: number;
};

export default function LabPlotInner({
  data,
  layout,
  config,
  height = 220,
  className,
  revision,
}: Props) {
  const { scene: darkScene, ...darkRest } = plotlyDark;
  const merged: Partial<Layout> = {
    ...darkRest,
    ...layout,
    height,
    autosize: true,
    xaxis: { ...plotlyDark.xaxis, ...layout?.xaxis },
    yaxis: { ...plotlyDark.yaxis, ...layout?.yaxis },
    uirevision: "hardai-lab",
  };
  if (layout?.yaxis2) merged.yaxis2 = layout.yaxis2;
  if (layout?.scene) merged.scene = { ...darkScene, ...layout.scene };

  return (
    <div className={className ?? "labplot"}>
      <Plot
        data={data}
        layout={merged}
        config={{ ...plotlyConfig, ...config }}
        revision={revision}
        useResizeHandler
        style={{ width: "100%", height }}
      />
    </div>
  );
}
