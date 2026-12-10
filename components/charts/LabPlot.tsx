"use client";

import dynamic from "next/dynamic";

const LabPlot = dynamic(() => import("./LabPlotInner"), {
  ssr: false,
  loading: () => <div className="labplot-fallback">Loading traces…</div>,
});

export default LabPlot;
