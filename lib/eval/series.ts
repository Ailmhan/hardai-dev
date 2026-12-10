/**
 * Numbers that exist. Do not invent mocap, RMSE-vs-arm, or a lab cell.
 *
 * ROS pick: github.com/Ailmhan/ros2-perception-target @ 45619fa
 * PPO / classical: github.com/Ailmhan/cell-gym @ da6365c
 */

export const ROS_SHA = "45619fa";
export const GYM_SHA = "da6365c";
export const ROS_URL = "https://github.com/Ailmhan/ros2-perception-target";
export const GYM_URL = "https://github.com/Ailmhan/cell-gym";

/** Warm image→pose table, 10 Dec 2026, Asia/Almaty. Trial 1 has no inference sample. */
export const WARM_TRIALS: {
  trial: number;
  e2eMs: number;
  inferenceMs: number | null;
  x: number;
  y: number;
  z: number;
}[] = [
  { trial: 1, e2eMs: 30.8, inferenceMs: null, x: 0.37, y: -0.013, z: 0.265 },
  { trial: 2, e2eMs: 30.1, inferenceMs: 29.9, x: 0.33, y: 0.009, z: 0.259 },
  { trial: 3, e2eMs: 37.5, inferenceMs: 29.9, x: 0.33, y: 0.026, z: 0.289 },
  { trial: 4, e2eMs: 30.4, inferenceMs: 29.9, x: 0.344, y: 0.049, z: 0.264 },
  { trial: 5, e2eMs: 32.0, inferenceMs: 29.9, x: 0.267, y: -0.009, z: 0.325 },
  { trial: 6, e2eMs: 26.4, inferenceMs: 29.9, x: 0.295, y: -0.004, z: 0.303 },
  { trial: 7, e2eMs: 27.1, inferenceMs: 29.9, x: 0.316, y: 0.002, z: 0.29 },
  { trial: 8, e2eMs: 30.9, inferenceMs: 27.1, x: 0.37, y: -0.013, z: 0.265 },
  { trial: 9, e2eMs: 30.4, inferenceMs: 27.1, x: 0.33, y: 0.009, z: 0.259 },
  { trial: 10, e2eMs: 39.9, inferenceMs: 27.1, x: 0.33, y: 0.026, z: 0.289 },
];

export const MEASURED_ROS = {
  imageToPoseMs: 31.5,
  inferenceMs: 28.9,
  cycleMs: 7800,
  precision: 1.0,
  recall: 0.87,
  cycles: "10/10",
  date: "10 Dec 2026",
} as const;

/**
 * Downsampled SB3 Monitor (4 DummyVecEnv, 1686 episodes, wall-clock t).
 * First 20 mean −206.67, last 40 mean +413.24 — matches results/ppo_metrics.json.
 * x = steps at bin centre, 400k run.
 */
export const PPO_RETURN: { steps: number; r: number }[] = [
  { steps: 2500, r: -196.3 },
  { steps: 12500, r: -165.54 },
  { steps: 22500, r: -133.25 },
  { steps: 32500, r: -62.01 },
  { steps: 42500, r: -31.75 },
  { steps: 52500, r: 58.43 },
  { steps: 62500, r: 129.11 },
  { steps: 72500, r: 215.69 },
  { steps: 82500, r: 259.59 },
  { steps: 92500, r: 256.07 },
  { steps: 102499, r: 278.1 },
  { steps: 112500, r: 312.8 },
  { steps: 122500, r: 303.72 },
  { steps: 132500, r: 307.0 },
  { steps: 142500, r: 375.49 },
  { steps: 152500, r: 351.17 },
  { steps: 162500, r: 375.47 },
  { steps: 172500, r: 340.35 },
  { steps: 182500, r: 322.92 },
  { steps: 192500, r: 360.97 },
  { steps: 202500, r: 388.49 },
  { steps: 212500, r: 393.87 },
  { steps: 222500, r: 382.64 },
  { steps: 232500, r: 386.31 },
  { steps: 242499, r: 388.22 },
  { steps: 252500, r: 395.15 },
  { steps: 262500, r: 409.07 },
  { steps: 272500, r: 413.35 },
  { steps: 282500, r: 420.78 },
  { steps: 292500, r: 405.43 },
  { steps: 302500, r: 406.35 },
  { steps: 312500, r: 401.93 },
  { steps: 322500, r: 401.31 },
  { steps: 332500, r: 393.75 },
  { steps: 342500, r: 414.2 },
  { steps: 352500, r: 410.68 },
  { steps: 362500, r: 405.18 },
  { steps: 372500, r: 423.8 },
  { steps: 382500, r: 428.08 },
  { steps: 392500, r: 408.72 },
];

export const PLACE_BARS = [
  { id: "classical", label: "Classical PickPolicy", n: 20, place: 19, note: "one attach miss published" },
  { id: "ppo", label: "PPO MlpPolicy", n: 20, place: 0, note: "400k CPU steps, dense residual-on-IK" },
  { id: "random", label: "Random residual", n: 10, place: 0, note: "same action space" },
] as const;

export const PPO_SUMMARY = {
  steps: 400_000,
  firstReturn: -207,
  lastReturn: 413,
  place: "0/20",
  heldAtTimeout: "10/20",
  meanCupPlaceM: 0.14,
  seconds: 303,
  fps: 1323,
} as const;
