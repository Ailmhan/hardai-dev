import type { Layout, Config } from "plotly.js";

const fontDark = {
  family: 'ui-monospace, "IBM Plex Mono", "SF Mono", Menlo, Consolas, monospace',
  size: 11,
  color: "#9aa3ad",
};

const fontLight = {
  ...fontDark,
  color: "#6b6660",
};

const axisDark = {
  gridcolor: "#1c242c",
  zerolinecolor: "#2a323c",
  linecolor: "#2a323c",
  tickcolor: "#2a323c",
  color: "#8b95a3",
  automargin: true as const,
};

const axisLight = {
  gridcolor: "#e8e2d8",
  zerolinecolor: "#d3cdc3",
  linecolor: "#d3cdc3",
  tickcolor: "#d3cdc3",
  color: "#8a8580",
  automargin: true as const,
};

export const plotlyDark = {
  font: fontDark,
  paper_bgcolor: "rgba(0,0,0,0)",
  plot_bgcolor: "#0e1216",
  margin: { t: 36, r: 16, b: 40, l: 48, pad: 0 },
  colorway: ["#6ec8ff", "#e6a23c", "#8b7dff", "#3d8f4a", "#e06b1f"],
  hovermode: "x unified" as const,
  hoverlabel: {
    bgcolor: "#14181c",
    bordercolor: "#2a323c",
    font: { ...fontDark, size: 11, color: "#e8eef4" },
  },
  legend: {
    orientation: "h" as const,
    y: 1.18,
    x: 0,
    font: { ...fontDark, size: 10 },
    bgcolor: "rgba(0,0,0,0)",
  },
  xaxis: axisDark,
  yaxis: axisDark,
  scene: {
    bgcolor: "#0e1216",
    xaxis: { ...axisDark, backgroundcolor: "#0e1216", gridcolor: "#1c242c", title: { text: "X (m)" } },
    yaxis: { ...axisDark, backgroundcolor: "#0e1216", gridcolor: "#1c242c", title: { text: "Y (m)" } },
    zaxis: { ...axisDark, backgroundcolor: "#0e1216", gridcolor: "#1c242c", title: { text: "Z (m)" } },
    camera: { eye: { x: 1.55, y: 1.35, z: 0.95 } },
  },
} satisfies Partial<Layout>;

export const plotlyLight = {
  font: fontLight,
  paper_bgcolor: "rgba(0,0,0,0)",
  plot_bgcolor: "#f4f0ea",
  margin: { t: 28, r: 12, b: 36, l: 44, pad: 0 },
  colorway: ["#e06b1f", "#2f6fed", "#3d8f4a", "#c43b2e"],
  hovermode: "x unified" as const,
  hoverlabel: {
    bgcolor: "#fff",
    bordercolor: "#d3cdc3",
    font: { ...fontLight, size: 11, color: "#1a1916" },
  },
  legend: {
    orientation: "h" as const,
    y: 1.16,
    x: 0,
    font: { ...fontLight, size: 10 },
    bgcolor: "rgba(0,0,0,0)",
  },
  xaxis: axisLight,
  yaxis: axisLight,
} satisfies Partial<Layout>;

export const plotlyConfig: Partial<Config> = {
  displaylogo: false,
  responsive: true,
  displayModeBar: true,
  modeBarButtonsToRemove: [
    "lasso2d",
    "select2d",
    "autoScale2d",
    "toggleSpikelines",
    "hoverClosestCartesian",
    "hoverCompareCartesian",
  ],
  toImageButtonOptions: { format: "png", filename: "hardai-trace", scale: 2 },
};
