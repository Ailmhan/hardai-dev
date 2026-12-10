"use client";

import { Html, OrbitControls, ContactShadows } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import type { Group } from "three";
import type { CellSnapshot } from "@/lib/cell/cycle";
import { GRIP_OPEN, TABLE_TOP_Z } from "@/lib/cell/kinematics";
import { MEASURED_PICK, PLACE } from "@/lib/cell/kinematics";

type Props = {
  snap: RefObject<CellSnapshot>;
  cutaway: boolean;
  labels: boolean;
  state: string;
};

const graphite = "#6d7278";
const accent = "#e06b1f";
const black = "#1a1a1a";
const table = "#c4b39a";
const post = "#9a9c9f";

function Arm({ snap }: { snap: RefObject<CellSnapshot> }) {
  const pan = useRef<Group>(null);
  const lift = useRef<Group>(null);
  const elbow = useRef<Group>(null);
  const w1 = useRef<Group>(null);
  const w2 = useRef<Group>(null);
  const w3 = useRef<Group>(null);
  const left = useRef<Group>(null);
  const right = useRef<Group>(null);

  useFrame(() => {
    const q = snap.current.joints;
    const g = snap.current.gripper;
    if (pan.current) pan.current.rotation.z = q.shoulder_pan;
    if (lift.current) lift.current.rotation.y = -q.shoulder_lift;
    if (elbow.current) elbow.current.rotation.y = -q.elbow;
    if (w1.current) w1.current.rotation.y = -q.wrist_1;
    if (w2.current) w2.current.rotation.x = q.wrist_2;
    if (w3.current) w3.current.rotation.x = q.wrist_3;
    if (left.current) left.current.position.y = g;
    if (right.current) right.current.position.y = -g;
  });

  return (
    <group>
      <mesh position={[0, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.085, 0.085, 0.08, 28]} />
        <meshStandardMaterial color={graphite} metalness={0.35} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.09]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.055, 0.04, 24]} />
        <meshStandardMaterial color={accent} metalness={0.2} roughness={0.4} />
      </mesh>

      <group ref={pan} position={[0, 0, 0.14]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.048, 0.048, 0.07, 24]} />
          <meshStandardMaterial color={accent} metalness={0.2} roughness={0.4} />
        </mesh>
        <group ref={lift}>
          <mesh position={[0.14, 0, 0]} castShadow>
            <boxGeometry args={[0.28, 0.072, 0.072]} />
            <meshStandardMaterial color={graphite} metalness={0.3} roughness={0.42} />
          </mesh>
          <mesh castShadow>
            <cylinderGeometry args={[0.038, 0.038, 0.07, 20]} />
            <meshStandardMaterial color={accent} metalness={0.2} roughness={0.4} />
          </mesh>
          <group ref={elbow} position={[0.28, 0, 0]}>
            <mesh position={[0.125, 0, 0]} castShadow>
              <boxGeometry args={[0.25, 0.062, 0.062]} />
              <meshStandardMaterial color={accent} metalness={0.2} roughness={0.4} />
            </mesh>
            <mesh castShadow>
              <cylinderGeometry args={[0.034, 0.034, 0.062, 20]} />
              <meshStandardMaterial color={graphite} metalness={0.3} roughness={0.42} />
            </mesh>
            <group ref={w1} position={[0.25, 0, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.028, 0.028, 0.055, 20]} />
                <meshStandardMaterial color={graphite} metalness={0.35} roughness={0.4} />
              </mesh>
              <group ref={w2}>
                <group ref={w3}>
                  <mesh position={[0.04, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
                    <cylinderGeometry args={[0.02, 0.02, 0.08, 16]} />
                    <meshStandardMaterial color={black} metalness={0.5} roughness={0.35} />
                  </mesh>
                  <group position={[0.12, 0, 0]}>
                    <mesh position={[-0.01, 0, 0]} castShadow>
                      <boxGeometry args={[0.03, 0.072, 0.038]} />
                      <meshStandardMaterial color={accent} metalness={0.2} roughness={0.4} />
                    </mesh>
                    <group ref={left} position={[0.01, GRIP_OPEN, 0]}>
                      <mesh position={[0.028, 0, 0]} castShadow>
                        <boxGeometry args={[0.058, 0.012, 0.022]} />
                        <meshStandardMaterial color={black} metalness={0.4} roughness={0.4} />
                      </mesh>
                    </group>
                    <group ref={right} position={[0.01, -GRIP_OPEN, 0]}>
                      <mesh position={[0.028, 0, 0]} castShadow>
                        <boxGeometry args={[0.058, 0.012, 0.022]} />
                        <meshStandardMaterial color={black} metalness={0.4} roughness={0.4} />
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
  useFrame(() => {
    const c = snap.current.cup;
    if (!ref.current) return;
    ref.current.position.set(c.x, c.y, c.z);
  });
  return (
    <group ref={ref}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.028, 0.07, 24]} />
        <meshStandardMaterial color="#f3efe8" roughness={0.55} metalness={0.05} />
      </mesh>
      <mesh position={[0.038, 0, 0.005]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.018, 0.005, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#e7e0d6" roughness={0.5} />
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
        <sphereGeometry args={[0.012, 16, 16]} />
        <meshStandardMaterial color="#c43b2e" emissive="#c43b2e" emissiveIntensity={0.25} />
      </mesh>
      <Html center distanceFactor={2.2} style={{ pointerEvents: "none" }} zIndexRange={[20, 0]}>
        <div className="cell-pin" style={{ opacity: show ? 1 : 0, transform: show ? "none" : "scale(0.96)" }}>
          <b>{id}</b>
          <span>{title}</span>
        </div>
      </Html>
    </group>
  );
}

function Markers() {
  return (
    <group>
      <mesh position={[MEASURED_PICK.x, MEASURED_PICK.y, TABLE_TOP_Z + 0.002]} rotation={[0, 0, 0]}>
        <ringGeometry args={[0.038, 0.048, 32]} />
        <meshStandardMaterial color="#3d8f4a" roughness={0.5} />
      </mesh>
      <mesh position={[PLACE.x, PLACE.y, TABLE_TOP_Z + 0.008]}>
        <boxGeometry args={[0.11, 0.11, 0.016]} />
        <meshStandardMaterial color={accent} roughness={0.45} />
      </mesh>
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
  const tableOpacity = cutaway ? 0.28 : 1;
  const pin = labels ? activePin(state) : "";
  return (
    <group rotation={[-Math.PI / 2, 0, 0]}>
      <mesh position={[0.32, 0, 0.02]} receiveShadow>
        <boxGeometry args={[0.72, 0.46, 0.04]} />
        <meshStandardMaterial
          color={table}
          roughness={0.7}
          metalness={0.05}
          transparent={cutaway}
          opacity={tableOpacity}
        />
      </mesh>
      {cutaway && (
        <mesh position={[0.37, 0, 0.12]}>
          <boxGeometry args={[0.26, 0.32, 0.24]} />
          <meshStandardMaterial color="#3d8f4a" wireframe opacity={0.5} transparent />
        </mesh>
      )}
      <Arm snap={snap} />
      <Cup snap={snap} />
      <Markers />
      <mesh position={[0.18, 0.2, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.04, 16]} />
        <meshStandardMaterial color={post} metalness={0.35} roughness={0.45} />
      </mesh>
      <mesh position={[0.18, 0.2, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.011, 0.011, 0.4, 12]} />
        <meshStandardMaterial color={post} metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh position={[0.19, 0.1, 0.4]} rotation={[0.4, 0, 0.15]}>
        <boxGeometry args={[0.012, 0.22, 0.012]} />
        <meshStandardMaterial color={post} metalness={0.4} roughness={0.4} />
      </mesh>
      <group position={[0.2, 0.02, 0.4]} rotation={[0.15, 0.55, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.055, 0.1, 0.04]} />
          <meshStandardMaterial color={black} metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0.032, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.016, 0.018, 0.022, 16]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
        <mesh position={[0.044, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <ringGeometry args={[0.012, 0.018, 20]} />
          <meshStandardMaterial color={accent} />
        </mesh>
      </group>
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
      <ambientLight intensity={0.72} />
      <directionalLight position={[1.4, 2.2, 1.1]} intensity={1.35} castShadow shadow-mapSize={1024} />
      <directionalLight position={[-1.2, 1.2, -0.6]} intensity={0.35} />
      <directionalLight position={[0.2, 0.8, 1.6]} intensity={0.25} color="#ffe8c8" />
    </>
  );
}

export default function CellCanvas({ snap, cutaway, labels, state }: Props) {
  const dpr = useMemo(() => (typeof window === "undefined" ? 1 : Math.min(2, window.devicePixelRatio || 1)), []);
  return (
    <Canvas
      camera={{ position: [0.92, 0.58, 0.82], fov: 34, near: 0.05, far: 12 }}
      dpr={dpr}
      gl={{ antialias: true, alpha: true }}
      shadows
    >
      <color attach="background" args={["#f6f3ee"]} />
      <Lights />
      <CellRig snap={snap} cutaway={cutaway} labels={labels} state={state} />
      <ContactShadows position={[0, -0.02, 0]} opacity={0.38} scale={2.6} blur={2.4} far={1.8} />
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={0.65}
        maxDistance={2.1}
        maxPolarAngle={Math.PI / 2.08}
        target={[0.28, 0.16, 0.02]}
      />
    </Canvas>
  );
}
