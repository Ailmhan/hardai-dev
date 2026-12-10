"use client";

import { ContactShadows, Html, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import { MathUtils, type Group } from "three";
import type { CellSnapshot } from "@/lib/cell/cycle";
import { GRIP_OPEN, MEASURED_PICK, PLACE, TABLE_TOP_Z } from "@/lib/cell/kinematics";

type Props = {
  snap: RefObject<CellSnapshot>;
  cutaway: boolean;
  labels: boolean;
  state: string;
};

const AL = "#9aa0a6";
const AL_DARK = "#5c6166";
const JOINT = "#c2410c";
const BLACK = "#1c1d20";
const TABLE = "#3a3d42";

function Metal({ color, metalness = 0.68, roughness = 0.32 }: { color: string; metalness?: number; roughness?: number }) {
  return <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} envMapIntensity={0.9} />;
}

function lerpAng(cur: number, target: number, k: number) {
  let d = target - cur;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return cur + d * k;
}

function Arm({ snap }: { snap: RefObject<CellSnapshot> }) {
  const pan = useRef<Group>(null);
  const lift = useRef<Group>(null);
  const elbow = useRef<Group>(null);
  const w1 = useRef<Group>(null);
  const w2 = useRef<Group>(null);
  const w3 = useRef<Group>(null);
  const left = useRef<Group>(null);
  const right = useRef<Group>(null);
  const q = useRef({ pan: 0, lift: 0, elbow: 0, w1: 0, w2: 0, w3: 0, g: GRIP_OPEN });

  useFrame((_, dt) => {
    const j = snap.current.joints;
    const k = 1 - Math.exp(-14 * Math.min(dt, 0.05));
    q.current.pan = lerpAng(q.current.pan, j.shoulder_pan, k);
    q.current.lift = lerpAng(q.current.lift, -j.shoulder_lift, k);
    q.current.elbow = lerpAng(q.current.elbow, -j.elbow, k);
    q.current.w1 = lerpAng(q.current.w1, -j.wrist_1, k);
    q.current.w2 = lerpAng(q.current.w2, j.wrist_2, k);
    q.current.w3 = lerpAng(q.current.w3, j.wrist_3, k);
    q.current.g = MathUtils.lerp(q.current.g, snap.current.gripper, k);
    if (pan.current) pan.current.rotation.z = q.current.pan;
    if (lift.current) lift.current.rotation.y = q.current.lift;
    if (elbow.current) elbow.current.rotation.y = q.current.elbow;
    if (w1.current) w1.current.rotation.y = q.current.w1;
    if (w2.current) w2.current.rotation.x = q.current.w2;
    if (w3.current) w3.current.rotation.x = q.current.w3;
    if (left.current) left.current.position.y = q.current.g;
    if (right.current) right.current.position.y = -q.current.g;
  });

  return (
    <group>
      <mesh position={[0, 0, 0.035]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.1, 0.07, 48]} />
        <Metal color={AL_DARK} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.078]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.062, 0.062, 0.028, 40]} />
        <Metal color={JOINT} metalness={0.4} roughness={0.36} />
      </mesh>

      <group ref={pan} position={[0, 0, 0.14]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.08, 40]} />
          <Metal color={JOINT} metalness={0.4} roughness={0.36} />
        </mesh>
        <group ref={lift}>
          <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.034, 0.034, 0.28, 28]} />
            <Metal color={AL} />
          </mesh>
          <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.038, 0.038, 0.055, 28]} />
            <Metal color={AL_DARK} roughness={0.38} />
          </mesh>
          <mesh castShadow>
            <cylinderGeometry args={[0.04, 0.04, 0.072, 36]} />
            <Metal color={JOINT} metalness={0.4} roughness={0.36} />
          </mesh>
          <group ref={elbow} position={[0.28, 0, 0]}>
            <mesh position={[0.125, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.03, 0.03, 0.25, 28]} />
              <Metal color={AL} />
            </mesh>
            <mesh castShadow>
              <cylinderGeometry args={[0.036, 0.036, 0.064, 36]} />
              <Metal color={JOINT} metalness={0.4} roughness={0.36} />
            </mesh>
            <group ref={w1} position={[0.25, 0, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.028, 0.028, 0.056, 32]} />
                <Metal color={AL_DARK} />
              </mesh>
              <group ref={w2}>
                <group ref={w3}>
                  <mesh position={[0.045, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
                    <cylinderGeometry args={[0.018, 0.02, 0.09, 24]} />
                    <Metal color={BLACK} metalness={0.55} roughness={0.28} />
                  </mesh>
                  <group position={[0.12, 0, 0]}>
                    <mesh position={[-0.008, 0, 0]} castShadow>
                      <boxGeometry args={[0.028, 0.07, 0.036]} />
                      <Metal color={AL_DARK} roughness={0.35} />
                    </mesh>
                    <group ref={left} position={[0.012, GRIP_OPEN, 0]}>
                      <mesh position={[0.03, 0, 0]} castShadow>
                        <boxGeometry args={[0.06, 0.01, 0.02]} />
                        <Metal color={BLACK} metalness={0.5} roughness={0.3} />
                      </mesh>
                    </group>
                    <group ref={right} position={[0.012, -GRIP_OPEN, 0]}>
                      <mesh position={[0.03, 0, 0]} castShadow>
                        <boxGeometry args={[0.06, 0.01, 0.02]} />
                        <Metal color={BLACK} metalness={0.5} roughness={0.3} />
                      </mesh>
                    </group>
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

function Cup({ snap }: { snap: RefObject<CellSnapshot> }) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    const c = snap.current.cup;
    if (!ref.current) return;
    const k = 1 - Math.exp(-16 * Math.min(dt, 0.05));
    ref.current.position.x = MathUtils.lerp(ref.current.position.x, c.x, k);
    ref.current.position.y = MathUtils.lerp(ref.current.position.y, c.y, k);
    ref.current.position.z = MathUtils.lerp(ref.current.position.z, c.z, k);
  });
  return (
    <group ref={ref} position={[MEASURED_PICK.x, MEASURED_PICK.y, 0.075]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.031, 0.027, 0.068, 32]} />
        <meshStandardMaterial color="#ece8e1" roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0, 0.032]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.029, 0.029, 0.006, 32]} />
        <meshStandardMaterial color="#d9d3cb" roughness={0.4} />
      </mesh>
      <mesh position={[0.036, 0, 0.004]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.016, 0.0045, 10, 20, Math.PI]} />
        <meshStandardMaterial color="#ded8d0" roughness={0.45} />
      </mesh>
    </group>
  );
}

function Pin({
  position,
  id,
  title,
  show,
}: {
  position: [number, number, number];
  id: string;
  title: string;
  show: boolean;
}) {
  return (
    <group position={position}>
      <mesh visible={show}>
        <sphereGeometry args={[0.008, 16, 16]} />
        <meshStandardMaterial color="#ea580c" emissive="#ea580c" emissiveIntensity={0.15} />
      </mesh>
      <Html center distanceFactor={2.1} style={{ pointerEvents: "none" }} zIndexRange={[20, 0]}>
        <div className="cell-pin" style={{ opacity: show ? 1 : 0 }}>
          <b>{id}</b>
          <span>{title}</span>
        </div>
      </Html>
    </group>
  );
}

function OpticalTable() {
  const holes = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 11; i++) {
      for (let j = 0; j < 7; j++) {
        pts.push([0.08 + i * 0.055, -0.18 + j * 0.055, 0.041]);
      }
    }
    return pts;
  }, []);
  return (
    <group>
      <mesh position={[0.34, 0, 0.02]} receiveShadow>
        <boxGeometry args={[0.78, 0.5, 0.04]} />
        <meshStandardMaterial color={TABLE} roughness={0.62} metalness={0.22} />
      </mesh>
      {holes.map((p, n) => (
        <mesh key={n} position={p} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.004, 0.004, 0.006, 8]} />
          <meshStandardMaterial color="#1a1b1e" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function Markers() {
  return (
    <group>
      <mesh position={[MEASURED_PICK.x, MEASURED_PICK.y, TABLE_TOP_Z + 0.003]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.036, 0.044, 48]} />
        <meshStandardMaterial color="#3f7d4a" roughness={0.45} />
      </mesh>
      <mesh position={[PLACE.x, PLACE.y, TABLE_TOP_Z + 0.006]}>
        <boxGeometry args={[0.1, 0.1, 0.012]} />
        <meshStandardMaterial color="#c2410c" roughness={0.4} metalness={0.15} />
      </mesh>
    </group>
  );
}

function CameraPost() {
  return (
    <group>
      <mesh position={[0.18, 0.21, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.028, 0.032, 0.04, 24]} />
        <Metal color={AL_DARK} />
      </mesh>
      <mesh position={[0.18, 0.21, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.4, 16]} />
        <Metal color={AL} roughness={0.35} />
      </mesh>
      <mesh position={[0.19, 0.1, 0.4]} rotation={[0.4, 0, 0.15]}>
        <cylinderGeometry args={[0.007, 0.007, 0.22, 12]} />
        <Metal color={AL_DARK} />
      </mesh>
      <group position={[0.2, 0.02, 0.4]} rotation={[0.15, 0.55, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.05, 0.09, 0.036]} />
          <Metal color={BLACK} metalness={0.55} roughness={0.28} />
        </mesh>
        <mesh position={[0.03, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.014, 0.016, 0.02, 24]} />
          <Metal color="#111" metalness={0.6} roughness={0.22} />
        </mesh>
        <mesh position={[0.042, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.011, 0.011, 0.008, 24]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.12} />
        </mesh>
      </group>
    </group>
  );
}

function activePin(state: string): "CAM" | "TF" | "GRIP" | "PLC" | "IK" {
  if (state === "HOME" || state === "WAIT_TARGET") return "CAM";
  if (state === "TO_APPROACH" || state === "TO_GRASP") return "TF";
  if (state === "CLOSE" || state === "LIFT") return "GRIP";
  if (state === "TO_PLACE_APP" || state === "TO_PLACE" || state === "OPEN") return "PLC";
  return "IK";
}

function CellRig({ snap, cutaway, labels, state }: Props) {
  const pin = labels ? activePin(state) : "";
  return (
    <group rotation={[-Math.PI / 2, 0, 0]}>
      <OpticalTable />
      {cutaway && (
        <mesh position={[0.37, 0, 0.12]}>
          <boxGeometry args={[0.26, 0.32, 0.24]} />
          <meshStandardMaterial color="#3f7d4a" wireframe opacity={0.45} transparent />
        </mesh>
      )}
      <Arm snap={snap} />
      <Cup snap={snap} />
      <Markers />
      <CameraPost />
      <Pin position={[0.2, 0.08, 0.48]} id="CAM" title="JPEG replay" show={pin === "CAM"} />
      <Pin position={[MEASURED_PICK.x, MEASURED_PICK.y - 0.06, 0.18]} id="TF" title="target" show={pin === "TF"} />
      <Pin position={[MEASURED_PICK.x, MEASURED_PICK.y, 0.22]} id="GRIP" title="gripper" show={pin === "GRIP"} />
      <Pin position={[PLACE.x + 0.04, PLACE.y + 0.06, 0.14]} id="PLC" title="place" show={pin === "PLC"} />
      <Pin position={[0.02, -0.08, 0.22]} id="IK" title="PickPolicy" show={pin === "IK"} />
    </group>
  );
}

function Lights() {
  return (
    <>
      <hemisphereLight args={["#f3f1ec", "#8a8680", 0.55]} />
      <directionalLight
        position={[1.6, 2.4, 1.2]}
        intensity={1.55}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.2}
        shadow-camera-far={6}
        shadow-camera-left={-1.2}
        shadow-camera-right={1.2}
        shadow-camera-top={1.2}
        shadow-camera-bottom={-1.2}
      />
      <directionalLight position={[-1.4, 1.4, -0.8]} intensity={0.28} />
      <directionalLight position={[0.1, 0.9, 1.8]} intensity={0.22} color="#fff4e5" />
    </>
  );
}

export default function CellCanvas({ snap, cutaway, labels, state }: Props) {
  const dpr = useMemo(() => (typeof window === "undefined" ? 1 : Math.min(2, window.devicePixelRatio || 1)), []);
  return (
    <Canvas
      camera={{ position: [1.02, 0.62, 0.78], fov: 32, near: 0.04, far: 14 }}
      dpr={dpr}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      shadows
    >
      <color attach="background" args={["#eceae6"]} />
      <fog attach="fog" args={["#eceae6", 2.4, 6.5]} />
      <Lights />
      <CellRig snap={snap} cutaway={cutaway} labels={labels} state={state} />
      <ContactShadows position={[0, -0.01, 0]} opacity={0.42} scale={2.8} blur={2.1} far={2} color="#1a1a1a" />
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={0.7}
        maxDistance={2.0}
        maxPolarAngle={Math.PI / 2.12}
        minPolarAngle={0.35}
        target={[0.3, 0.18, 0.02]}
        enableDamping
        dampingFactor={0.08}
      />
    </Canvas>
  );
}
