/** Closed-form pick IK. Lengths match urdf/pick_cell.urdf and kinematics.py. */

export type ArmJoints = {
  shoulder_pan: number;
  shoulder_lift: number;
  elbow: number;
  wrist_1: number;
  wrist_2: number;
  wrist_3: number;
};

export const D1 = 0.14;
export const A2 = 0.28;
export const A3 = 0.25;
export const D_TCP = 0.12;

export const GRIP_OPEN = 0.038;
export const GRIP_CLOSED = 0.012;

export const TABLE_Z = 0.09;
export const APPROACH_OFFSET = 0.12;
export const TABLE_TOP_Z = 0.04;

export const PLACE = { x: 0.42, y: 0.16, z: TABLE_Z } as const;

/** Warm trial 2, 10 Dec 2026, Asia/Almaty — representative still on the table. */
export const MEASURED_PICK = {
  x: 0.33,
  y: 0.009,
  zRaw: 0.259,
} as const;

function wrap(angle: number): number {
  return ((angle + Math.PI) % (2 * Math.PI)) - Math.PI;
}

export function ikToolDown(x: number, y: number, z: number): ArmJoints | null {
  const q1 = Math.atan2(y, x);
  const r = Math.hypot(x, y);
  const dr = r;
  const dz = z + D_TCP - D1;
  const d2 = dr * dr + dz * dz;
  const d = Math.sqrt(d2);
  const reach = A2 + A3;
  if (d > reach - 1e-6 || d < Math.abs(A2 - A3) + 1e-6 || d < 1e-6) return null;
  const cosElbow = Math.min(1, Math.max(-1, (A2 * A2 + A3 * A3 - d2) / (2 * A2 * A3)));
  const q3 = -(Math.PI - Math.acos(cosElbow));
  const alpha = Math.atan2(dz, dr);
  const q2 = alpha - Math.atan2(A3 * Math.sin(q3), A2 + A3 * Math.cos(q3));
  const q4 = -Math.PI / 2 - q2 - q3;
  return {
    shoulder_pan: wrap(q1),
    shoulder_lift: wrap(q2),
    elbow: wrap(q3),
    wrist_1: wrap(q4),
    wrist_2: 0,
    wrist_3: 0,
  };
}

export function mustIk(x: number, y: number, z: number, label: string): ArmJoints {
  const q = ikToolDown(x, y, z);
  if (!q) throw new Error(`IK miss: ${label}`);
  return q;
}

export function forwardTcp(q: ArmJoints): { x: number; y: number; z: number } {
  const { shoulder_pan: q1, shoulder_lift: q2, elbow: q3, wrist_1: q4 } = q;
  const r =
    A2 * Math.cos(q2) + A3 * Math.cos(q2 + q3) + D_TCP * Math.cos(q2 + q3 + q4);
  const z = D1 + A2 * Math.sin(q2) + A3 * Math.sin(q2 + q3) + D_TCP * Math.sin(q2 + q3 + q4);
  return { x: r * Math.cos(q1), y: r * Math.sin(q1), z };
}

export function interpolateJoints(start: ArmJoints, goal: ArmJoints, alpha: number): ArmJoints {
  const a = Math.min(1, Math.max(0, alpha));
  const s = 0.5 - 0.5 * Math.cos(Math.PI * a);
  const keys: (keyof ArmJoints)[] = [
    "shoulder_pan",
    "shoulder_lift",
    "elbow",
    "wrist_1",
    "wrist_2",
    "wrist_3",
  ];
  const out = { ...start };
  for (const k of keys) {
    const v0 = start[k];
    const v1 = goal[k];
    let delta = v1 - v0;
    delta = ((delta + Math.PI) % (2 * Math.PI)) - Math.PI;
    out[k] = v0 + s * delta;
  }
  return out;
}

export function lerp(a: number, b: number, t: number): number {
  const u = Math.min(1, Math.max(0, t));
  return a + (b - a) * u;
}

const home = ikToolDown(0.3, 0, 0.22);
export const HOME: ArmJoints = home ?? {
  shoulder_pan: 0,
  shoulder_lift: 0.7,
  elbow: -1.4,
  wrist_1: -0.87,
  wrist_2: 0,
  wrist_3: 0,
};

export const Q_APP = mustIk(MEASURED_PICK.x, MEASURED_PICK.y, TABLE_Z + APPROACH_OFFSET, "approach");
export const Q_PICK = mustIk(MEASURED_PICK.x, MEASURED_PICK.y, TABLE_Z, "grasp");
export const Q_PLACE_APP = mustIk(PLACE.x, PLACE.y, PLACE.z + APPROACH_OFFSET, "place approach");
export const Q_PLACE = mustIk(PLACE.x, PLACE.y, PLACE.z, "place");
