import {
  GRIP_CLOSED,
  GRIP_OPEN,
  HOME,
  interpolateJoints,
  lerp,
  MEASURED_PICK,
  PLACE,
  Q_APP,
  Q_PICK,
  Q_PLACE,
  Q_PLACE_APP,
  TABLE_Z,
  type ArmJoints,
  forwardTcp,
} from "./kinematics";

/** Measured on the machine that built the repo, 10 Dec 2026. */
export const MEASURED = {
  imageToPoseMs: 31.5,
  inferenceMs: 28.9,
  cycleMs: 7800,
  precision: 1.0,
  recall: 0.87,
  date: "10 Dec 2026",
  tz: "Asia/Almaty",
} as const;

export const FSM_STATES = [
  "HOME",
  "WAIT_TARGET",
  "TO_APPROACH",
  "TO_GRASP",
  "CLOSE",
  "LIFT",
  "TO_PLACE_APP",
  "TO_PLACE",
  "OPEN",
  "TO_HOME",
] as const;

export type FsmState = (typeof FSM_STATES)[number];

type Phase = {
  state: FsmState;
  duration: number;
  motion: boolean;
};

/**
 * Durations from CellConfig: six 1.2 s moves + two 0.2 s gripper dwells = 7.6 s.
 * Measured mean home-to-home is 7800 ms (interpolation + a couple of ticks).
 * HOME / WAIT_TARGET are shown so the FSM is complete; they are not in cycle_ms.
 */
export const PHASES: Phase[] = [
  { state: "HOME", duration: 0.28, motion: false },
  { state: "WAIT_TARGET", duration: 0.42, motion: false },
  { state: "TO_APPROACH", duration: 1.2, motion: true },
  { state: "TO_GRASP", duration: 1.2, motion: true },
  { state: "CLOSE", duration: 0.2, motion: true },
  { state: "LIFT", duration: 1.2, motion: true },
  { state: "TO_PLACE_APP", duration: 1.2, motion: true },
  { state: "TO_PLACE", duration: 1.2, motion: true },
  { state: "OPEN", duration: 0.2, motion: true },
  { state: "TO_HOME", duration: 1.2, motion: true },
];

export const MOTION_S = PHASES.filter((p) => p.motion).reduce((s, p) => s + p.duration, 0);
export const LOOP_S = PHASES.reduce((s, p) => s + p.duration, 0);

const START: Record<FsmState, number> = (() => {
  const out = {} as Record<FsmState, number>;
  let t = 0;
  for (const p of PHASES) {
    out[p.state] = t;
    t += p.duration;
  }
  return out;
})();

export function phaseAt(t: number): { phase: Phase; local: number; index: number } {
  let u = ((t % LOOP_S) + LOOP_S) % LOOP_S;
  for (let i = 0; i < PHASES.length; i++) {
    const p = PHASES[i];
    if (u <= p.duration || i === PHASES.length - 1) {
      return { phase: p, local: Math.min(u, p.duration), index: i };
    }
    u -= p.duration;
  }
  return { phase: PHASES[0], local: 0, index: 0 };
}

function jointsFor(state: FsmState, local: number, duration: number): ArmJoints {
  const a = duration > 0 ? local / duration : 1;
  switch (state) {
    case "HOME":
    case "WAIT_TARGET":
      return HOME;
    case "TO_APPROACH":
      return interpolateJoints(HOME, Q_APP, a);
    case "TO_GRASP":
      return interpolateJoints(Q_APP, Q_PICK, a);
    case "CLOSE":
      return Q_PICK;
    case "LIFT":
      return interpolateJoints(Q_PICK, Q_APP, a);
    case "TO_PLACE_APP":
      return interpolateJoints(Q_APP, Q_PLACE_APP, a);
    case "TO_PLACE":
      return interpolateJoints(Q_PLACE_APP, Q_PLACE, a);
    case "OPEN":
      return Q_PLACE;
    case "TO_HOME":
      return interpolateJoints(Q_PLACE, HOME, a);
  }
}

function gripFor(state: FsmState, local: number, duration: number): number {
  const a = duration > 0 ? local / duration : 1;
  if (state === "CLOSE") return lerp(GRIP_OPEN, GRIP_CLOSED, a);
  if (state === "OPEN") return lerp(GRIP_CLOSED, GRIP_OPEN, a);
  if (state === "LIFT" || state === "TO_PLACE_APP" || state === "TO_PLACE") return GRIP_CLOSED;
  return GRIP_OPEN;
}

function held(state: FsmState): boolean {
  return state === "LIFT" || state === "TO_PLACE_APP" || state === "TO_PLACE";
}

export type Vec3 = { x: number; y: number; z: number };

export type CellSnapshot = {
  t: number;
  state: FsmState;
  phaseIndex: number;
  phaseLocal: number;
  phaseDuration: number;
  joints: ArmJoints;
  gripper: number;
  tcp: Vec3;
  cup: Vec3 & { held: boolean };
  pose: Vec3;
  snapped: boolean;
  cycleMs: number;
  lastCycleMs: number;
  inferenceMs: number;
  aborted: boolean;
};

export function snapshotAt(t: number, lastCycleMs = MEASURED.cycleMs, aborted = false): CellSnapshot {
  const { phase, local, index } = phaseAt(t);
  const joints = jointsFor(phase.state, local, phase.duration);
  const tcp = forwardTcp(joints);
  const isHeld = held(phase.state);
  const cup = isHeld
    ? { x: tcp.x, y: tcp.y, z: tcp.z - 0.045, held: true }
    : phase.state === "OPEN" || phase.state === "TO_HOME"
      ? { x: PLACE.x, y: PLACE.y, z: TABLE_Z - 0.02, held: false }
      : { x: MEASURED_PICK.x, y: MEASURED_PICK.y, z: TABLE_Z - 0.02, held: false };

  const snapped = phase.state !== "HOME" && !(phase.state === "WAIT_TARGET" && local < 0.18);
  const pose = {
    x: MEASURED_PICK.x,
    y: MEASURED_PICK.y,
    z: snapped ? TABLE_Z : MEASURED_PICK.zRaw,
  };

  let motionElapsed = 0;
  if (phase.motion) {
    for (const p of PHASES) {
      if (p.state === phase.state) {
        motionElapsed += local;
        break;
      }
      if (p.motion) motionElapsed += p.duration;
    }
  }
  const cycleMs = phase.motion
    ? Math.min(MEASURED.cycleMs, (motionElapsed / MOTION_S) * MEASURED.cycleMs)
    : phase.state === "HOME"
      ? lastCycleMs
      : 0;

  return {
    t,
    state: phase.state,
    phaseIndex: index,
    phaseLocal: local,
    phaseDuration: phase.duration,
    joints,
    gripper: gripFor(phase.state, local, phase.duration),
    tcp,
    cup,
    pose,
    snapped,
    cycleMs,
    lastCycleMs,
    inferenceMs: MEASURED.inferenceMs,
    aborted,
  };
}

export function sampleChart(n = 80): { t: number; z: number; state: FsmState }[] {
  const out: { t: number; z: number; state: FsmState }[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * LOOP_S;
    const s = snapshotAt(t);
    out.push({ t, z: s.tcp.z, state: s.state });
  }
  return out;
}

/** Scripted EE / cup / joints. Not mocap. Not a measured cell. */
export function sampleTracks(n = 96): {
  t: number;
  tcp: Vec3;
  cup: Vec3 & { held: boolean };
  joints: ArmJoints;
  state: FsmState;
}[] {
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * LOOP_S;
    const s = snapshotAt(t);
    out.push({ t, tcp: s.tcp, cup: s.cup, joints: s.joints, state: s.state });
  }
  return out;
}

export const CHART = sampleChart();
export const TRACKS = sampleTracks();

export { START };
