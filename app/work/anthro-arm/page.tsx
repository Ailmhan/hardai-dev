import type { Metadata } from "next";
import Link from "next/link";
import { AnthroPlot } from "@/components/AnthroPlot";
import { ANTHRO } from "@/lib/anthro";

export const metadata: Metadata = {
  title: "Case: 7-DOF human-like arm",
  description:
    "Anthropomorphic 7-DOF arm: PoE FK, damped-least-squares IK, reachable grid, singularity at stretch. Not the ROS pick cell. Not hardware.",
  openGraph: { images: ["/anthro-arm.svg"] },
};

export default function AnthroArmCase() {
  const front = ANTHRO.workspace.front_grid;
  const voxels = ANTHRO.workspace.fk_voxels;
  const pvp = ANTHRO.pose_vs_position;
  return (
    <article>
      <p className="meta">Library · 7-DOF · not the pick cell</p>
      <h1>A human-like arm. Reachable position is not reachable pose.</h1>
      <p className="lead">
        Spherical shoulder, one elbow, spherical wrist. Product-of-exponentials
        FK and damped-least-squares IK. Typical adult lengths, not a measured
        person. The front reach (0.35, 0.12, 0.18) m is position-reachable and
        not reachable at the rest palm orientation. Stretched home is a
        singularity. None of this is mocap.
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/anthro-arm">
          github.com/Ailmhan/anthro-arm
        </a>
        <Link className="btn ghost" href="/work/ros2-perception-target">
          ROS cell (separate)
        </Link>
        <Link className="btn ghost" href="/work/panda-mink">
          Panda mink
        </Link>
      </p>
      <img src="/anthro-arm.svg" alt="Side view: grey rest, orange reach" />
      <div className="metrics four">
        <div>
          <b>
            {front.ok} / {front.n}
          </b>
          <span>front-of-chest position IK ({(front.fraction * 100).toFixed(0)}%)</span>
        </div>
        <div>
          <b>{voxels.volume_m3.toFixed(2)} m³</b>
          <span>4 cm voxels from {voxels.n_samples.toLocaleString()} ROM samples</span>
        </div>
        <div>
          <b>{ANTHRO.manipulability.rest.toFixed(3)}</b>
          <span>Yoshikawa at rest; stretched home is 0</span>
        </div>
        <div>
          <b>{pvp.position_only.ok ? "pos ok" : "pos miss"} / {pvp.full_pose_rest_orientation.ok ? "pose ok" : "pose miss"}</b>
          <span>same point, rest orientation</span>
        </div>
      </div>
      <h2>Rest vs reach, residual, sagittal hits</h2>
      <AnthroPlot />
      <p className="meta">
        Side view X–Z. Orange heatmap = position IK hit at y = 0.08 m. Solver
        numbers, not mocap. FK→IK roundtrip ({ANTHRO.bench.ok}/{ANTHRO.bench.n},
        median {(ANTHRO.bench.median_pos_err_m * 1000).toFixed(2)} mm) is a
        solver check, not hardware RMSE.
      </p>
      <h2>Install</h2>
      <pre>{`pip install -e ".[dev]"
python -m pytest -q
anthro-arm ik 0.35 0.12 0.18
anthro-arm workspace
anthro-arm urdf > /tmp/anthro.urdf`}</pre>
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
          Not a measured person.{" "}
          <span>Rounded adult ROM and lengths. Cylinder URDF for RViz, not CAD.</span>
        </li>
      </ul>
    </article>
  );
}
