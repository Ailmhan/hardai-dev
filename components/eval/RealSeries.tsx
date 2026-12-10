"use client";

import type { Data, Layout } from "plotly.js";
import LabPlot from "@/components/charts/LabPlot";
import {
  MEASURED_ROS,
  PLACE_BARS,
  PPO_RETURN,
  PPO_SUMMARY,
  WARM_TRIALS,
} from "@/lib/eval/series";

export function RealSeries() {
  return (
    <div className="evalhud-real">
      <div className="evalhud-panel-h">
        <span>Real series · Plotly.js · not marker error</span>
      </div>
      <div className="evalhud-real-split">
        <div>
          <PpoChart />
          <WarmChart />
          <WarmXy />
          <PlaceBars />
        </div>
        <NowStack />
      </div>
      <p className="evalhud-cap">
        No mocap, no RMSE-vs-arm. PPO curve from cell-gym Monitor CSVs (1686
        episodes). Pose and latency from the ROS warm table (n=10). Place bars:
        same MuJoCo plant, kinematic attach. Charts are Plotly.js, not hand-drawn
        SVG.
      </p>
    </div>
  );
}

function PpoChart() {
  const data: Data[] = [
    {
      type: "scatter",
      mode: "lines+markers",
      name: "dense return",
      x: PPO_RETURN.map((p) => p.steps),
      y: PPO_RETURN.map((p) => p.r),
      line: { color: "#6ec8ff", width: 2 },
      marker: { size: 4, color: "#6ec8ff" },
      hovertemplate: "step %{x:.0f}<br>return %{y:.1f}<extra></extra>",
    },
  ];
  const layout: Partial<Layout> = {
    title: { text: "PPO return · 400k CPU steps", font: { size: 11, color: "#8b95a3" }, x: 0 },
    xaxis: { title: { text: "steps" }, tickformat: "~s" },
    yaxis: { title: { text: "return" }, zeroline: true },
    shapes: [
      {
        type: "line",
        x0: 0,
        x1: 400000,
        y0: 0,
        y1: 0,
        line: { color: "#2a323c", width: 1 },
      },
    ],
    annotations: [
      {
        x: 392500,
        y: PPO_SUMMARY.lastReturn,
        text: `${PPO_SUMMARY.firstReturn} → ${PPO_SUMMARY.lastReturn}`,
        showarrow: false,
        font: { size: 10, color: "#6ec8ff" },
        xanchor: "right",
        yanchor: "bottom",
      },
    ],
    showlegend: false,
    margin: { t: 36, r: 12, b: 40, l: 48 },
  };
  return <LabPlot data={data} layout={layout} height={200} />;
}

function WarmChart() {
  const trials = WARM_TRIALS.map((p) => p.trial);
  const data: Data[] = [
    {
      type: "scatter",
      mode: "lines+markers",
      name: "pose z (m)",
      x: trials,
      y: WARM_TRIALS.map((p) => p.z),
      yaxis: "y",
      line: { color: "#8b7dff", width: 2 },
      marker: { size: 6 },
      hovertemplate: "trial %{x}<br>z %{y:.3f} m<extra></extra>",
    },
    {
      type: "scatter",
      mode: "lines+markers",
      name: "image→pose (ms)",
      x: trials,
      y: WARM_TRIALS.map((p) => p.e2eMs),
      yaxis: "y2",
      line: { color: "#e6a23c", width: 2 },
      marker: { size: 6 },
      hovertemplate: "trial %{x}<br>%{y:.1f} ms<extra></extra>",
    },
  ];
  const layout: Partial<Layout> = {
    title: { text: "Warm table · z and e2e latency", font: { size: 11, color: "#8b95a3" }, x: 0 },
    xaxis: { title: { text: "trial" }, dtick: 1 },
    yaxis: { title: { text: "z (m)" }, side: "left" },
    yaxis2: {
      title: { text: "ms" },
      overlaying: "y",
      side: "right",
      automargin: true,
      gridcolor: "rgba(0,0,0,0)",
      color: "#e6a23c",
    },
    legend: { orientation: "h", y: 1.18, x: 0 },
    margin: { t: 40, r: 44, b: 40, l: 48 },
  };
  return <LabPlot data={data} layout={layout} height={200} />;
}

function WarmXy() {
  const data: Data[] = [
    {
      type: "scatter",
      mode: "markers+text",
      name: "warm pose",
      x: WARM_TRIALS.map((p) => p.x),
      y: WARM_TRIALS.map((p) => p.y),
      text: WARM_TRIALS.map((p) => String(p.trial)),
      textposition: "top center",
      textfont: { size: 9, color: "#8b95a3" },
      marker: { size: 10, color: "#3d8f4a", line: { color: "#0e1216", width: 1 } },
      hovertemplate: "trial %{text}<br>x %{x:.3f} m<br>y %{y:.3f} m<extra></extra>",
    },
    {
      type: "scatter",
      mode: "markers",
      name: "trial 2 pick",
      x: [0.33],
      y: [0.009],
      marker: {
        size: 18,
        color: "rgba(0,0,0,0)",
        line: { color: "#e6a23c", width: 2 },
      },
      hovertemplate: "cycle pick XY<extra></extra>",
    },
  ];
  const layout: Partial<Layout> = {
    title: { text: "Warm pose X–Y · 10 stills, not mocap", font: { size: 11, color: "#8b95a3" }, x: 0 },
    xaxis: { title: { text: "x (m)" }, scaleanchor: "y", scaleratio: 1 },
    yaxis: { title: { text: "y (m)" } },
    showlegend: false,
    margin: { t: 36, r: 12, b: 40, l: 48 },
  };
  return <LabPlot data={data} layout={layout} height={220} />;
}

function PlaceBars() {
  const data: Data[] = [
    {
      type: "bar",
      orientation: "h",
      y: PLACE_BARS.map((b) => b.label),
      x: PLACE_BARS.map((b) => b.place / b.n),
      customdata: PLACE_BARS.map((b) => `${b.place}/${b.n} · ${b.note}`),
      marker: {
        color: PLACE_BARS.map((b) =>
          b.id === "classical" ? "#3d8f4a" : b.id === "ppo" ? "#e6a23c" : "#5a6570",
        ),
      },
      hovertemplate: "%{y}<br>%{customdata}<extra></extra>",
    },
  ];
  const layout: Partial<Layout> = {
    title: { text: "Place success · same plant", font: { size: 11, color: "#8b95a3" }, x: 0 },
    xaxis: { title: { text: "place rate" }, range: [0, 1], tickformat: ".0%" },
    yaxis: { automargin: true },
    showlegend: false,
    margin: { t: 36, r: 16, b: 40, l: 140 },
  };
  return <LabPlot data={data} layout={layout} height={180} />;
}

function NowStack() {
  return (
    <aside className="evalhud-now" aria-label="Measured numbers we actually have">
      <div>
        <em>Place now</em>
        <b>19/20</b>
        <span>classical · same plant</span>
      </div>
      <div>
        <em>PPO place</em>
        <b className="mute">0/20</b>
        <span>did not open on the pad</span>
      </div>
      <div>
        <em>Cycle</em>
        <b>
          {MEASURED_ROS.cycleMs}
          <small>ms</small>
        </b>
        <span>ROS 10/10 scripted</span>
      </div>
      <div>
        <em>Image → pose</em>
        <b>
          {MEASURED_ROS.imageToPoseMs}
          <small>ms</small>
        </b>
        <span>warm n=10</span>
      </div>
      <div>
        <em>P / R</em>
        <b>1.00/0.87</b>
        <span>30 held-out stills</span>
      </div>
    </aside>
  );
}
