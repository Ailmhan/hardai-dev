import type { Metadata } from "next";
import Link from "next/link";
import { AnthroPlot } from "@/components/AnthroPlot";

export const metadata: Metadata = {
  title: "Case: 7-DOF human-like arm",
  description:
    "Anthropomorphic 7-DOF arm: PoE FK, damped-least-squares IK. Not the ROS pick cell. Not hardware.",
  openGraph: { images: ["/anthro-arm.svg"] },
};

export default function AnthroArmCase() {
  return (
    <article>
      <p className="meta">Library · 7-DOF · not the pick cell</p>
      <h1>A human-like arm. Different chain, different solver.</h1>
      <p className="lead">
        Spherical shoulder, one elbow, spherical wrist. Product-of-exponentials
        FK and damped-least-squares IK with a fading null-space pull toward a
        bent-elbow rest. Typical adult lengths. Not a measured person and not a
        robot we own.
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/anthro-arm">
          github.com/Ailmhan/anthro-arm
        </a>
        <Link className="btn ghost" href="/work/ros2-perception-target">
          ROS cell (separate)
        </Link>
      </p>
      <img src="/anthro-arm.svg" alt="Side view: grey rest, orange reach" />
      <div className="metrics four">
        <div>
          <b>40 / 40</b>
          <span>FK→IK roundtrips, seed 0</span>
        </div>
        <div>
          <b>0.18 mm</b>
          <span>median position error</span>
        </div>
        <div>
          <b>4.35</b>
          <span>mean iterations</span>
        </div>
        <div>
          <b>~4 ms</b>
          <span>mean solve, this CPU</span>
        </div>
      </div>
      <h2>Rest vs reach, residual, sagittal hits</h2>
      <AnthroPlot />
      <p className="meta">
        Side view X–Z. Orange heatmap = IK hit at y = 0.08 m. Solver numbers, not
        mocap.
      </p>
      <h2>Install</h2>
      <pre>{`pip install -e ".[dev]"
python -m pytest -q
anthro-arm ik 0.35 0.12 0.18
anthro-arm bench`}</pre>
      <h2>What this is not</h2>
      <ul className="not-list">
        <li>
          Not the ROS pick cell.{" "}
          <span>No YOLO, no table snap, no 6-axis stand-in URDF.</span>
        </li>
        <li>
          Not hardware. <span>No commissioned arm, no mocap, no Franka.</span>
        </li>
        <li>
          Not MoveIt. <span>Closed DLS on a 7-vector. Joints  stay inside a rounded adult ROM.</span>
        </li>
      </ul>
    </article>
  );
}
