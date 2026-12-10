import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case: cell-gym",
  description:
    "Gymnasium/MuJoCo tabletop cup-pick with the same observe/act contract as PickPolicy. Not the ROS cell, not a real arm.",
  openGraph: { images: ["/env_place.png"] },
};

export default function CellGymCase() {
  return (
    <article>
      <p className="meta">Case study · ML environment</p>
      <h1>A policy needs a plant. This is that plant.</h1>
      <p className="lead">
        Gymnasium tabletop cup-pick, MuJoCo, same observe / act boxes as{" "}
        <span className="mono">PickPolicy</span> on the ROS cell. CPU. No Isaac.
        This is not the ROS cell and not a commissioned arm.
      </p>
      <p>
        Public repo:{" "}
        <a href="https://github.com/Ailmhan/cell-gym">github.com/Ailmhan/cell-gym</a>
        . MIT. Sister of{" "}
        <Link href="/work/ros2-perception-target">ros2-perception-target</Link>.
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/cell-gym">
          Open the repository
        </a>
        <Link className="btn ghost" href="/work/cell-gym/eval">
          Eval HUD
        </Link>
        <Link className="btn ghost" href="/work/ppo-pick">
          PPO run
        </Link>
        <Link className="btn ghost" href="/method/research">
          Research notes
        </Link>
      </p>

      <div className="simulab">
        <div className="simulab-head">
          <div className="simulab-head-l">
            <span className="simulab-pill">CellPick-v0</span>
            <span className="simulab-pill accent">MuJoCo · CPU</span>
          </div>
          <div className="simulab-head-r">Stand-in · not a real cell</div>
        </div>
        <div className="simulab-title">
          <div>
            <p className="simulab-kicker">Environment</p>
            <h2>Cup pick, same contract</h2>
          </div>
          <p className="simulab-lede">
            Pose, joints, gripper in. Residual-on-IK out.
            <span>25 Hz. Kinematic arm. Documented attach, not contact-rich grasp.</span>
          </p>
        </div>
        <img
          src="/env_place.png"
          alt="MuJoCo tabletop: 6-axis stand-in, red cup on the orange place pad"
          style={{ width: "100%", borderRadius: 16, margin: "8px 0 12px" }}
        />
        <div className="simulab-metrics" style={{ gridTemplateColumns: "repeat(4, minmax(0,1fr))" }}>
          <div>
            <em>Obs</em>
            <b>pose · q · g</b>
            <span>cup xyz, 6 joints, gripper</span>
          </div>
          <div>
            <em>Act</em>
            <b>Δxyz + g</b>
            <span>5 cm residual, then IK</span>
          </div>
          <div>
            <em>Hz</em>
            <b>25</b>
            <span>20 × 2 ms, panda-gym convention</span>
          </div>
          <div>
            <em>Sim-to-real</em>
            <b>none</b>
            <span>no hardware to transfer to</span>
          </div>
        </div>
        <p className="simulab-cap">
          Geometry matches the ROS URDF stand-in (D1 0.14, A2 0.28, A3 0.25, D_TCP
          0.12). Place pad at (0.42, 0.16, 0.09).
        </p>
      </div>

      <h2>Contract</h2>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>ROS cell</th>
              <th>cell-gym</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Observation</td>
              <td>PoseStamped, joints, gripper</td>
              <td>Same, plus relatives in <span className="mono">rich</span> mode</td>
            </tr>
            <tr>
              <td>Action</td>
              <td>Absolute 6 joints + fingers</td>
              <td>Residual Cartesian + gripper, IK inside the env</td>
            </tr>
            <tr>
              <td>Plant</td>
              <td>JointState publish, JPEG replay</td>
              <td>MuJoCo, arm pinned to commands</td>
            </tr>
            <tr>
              <td>Grasp</td>
              <td>Scripted open / close</td>
              <td>Kinematic attach when jaws close around the cup</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>How to run</h2>
      <pre>{`python -m venv .venv && source .venv/bin/activate
pip install torch --index-url https://download.pytorch.org/whl/cpu
pip install -e ".[dev]"
python train.py --dry-run
pytest -q
python eval_baseline.py --n 20`}</pre>
      <p>
        Classical <span className="mono">PickPolicy</span> on this plant:{" "}
        <strong>19 / 20</strong> place (10 Dec 2026). The miss is published in
        the repo JSON. PPO numbers live on{" "}
        <Link href="/work/ppo-pick">/work/ppo-pick</Link>.
      </p>

      <h2>What this is not</h2>
      <ul className="not-list">
        <li>
          Not the ROS cell.{" "}
          <span>No camera, no YOLO, no TF. Sister repository.</span>
        </li>
        <li>
          Not a real Panda or UR. <span>Primitive 6-axis stand-in.</span>
        </li>
        <li>
          Not contact-rich grasping.{" "}
          <span>Attach is explicit, documented, and required for the classical win.</span>
        </li>
        <li>
          Not a panda-gym fork.{" "}
          <span>Conventions only (25 Hz, 5 cm delta). Different robot, different simulator.</span>
        </li>
      </ul>
      <hr />
      <p className="meta">
        I need sponsorship and I will relocate for an on-site role. Remote from
        Kazakhstan only covers a visa delay before I am on site.
      </p>
    </article>
  );
}
