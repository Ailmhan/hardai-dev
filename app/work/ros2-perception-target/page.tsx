import type { Metadata } from "next";
import Link from "next/link";
import { CellExplainer } from "@/components/cell/CellExplainer";

export const metadata: Metadata = {
  title: "Case: ROS 2 pick cell",
  description:
    "ROS 2 Jazzy: YOLOv8n cup detection to a TF target in base_link, then a classical FSM+IK pick policy. Measured on Ubuntu 24.04, 10 Dec 2026.",
  openGraph: { images: ["/pick-cell.jpg"] },
};

const trials = [
  [1, "30.8", "—", "0.370", "−0.013", "0.265"],
  [2, "30.1", "29.9", "0.330", "0.009", "0.259"],
  [3, "37.5", "29.9", "0.330", "0.026", "0.289"],
  [4, "30.4", "29.9", "0.344", "0.049", "0.264"],
  [5, "32.0", "29.9", "0.267", "−0.009", "0.325"],
  [6, "26.4", "29.9", "0.295", "−0.004", "0.303"],
  [7, "27.1", "29.9", "0.316", "0.002", "0.290"],
  [8, "30.9", "27.1", "0.370", "−0.013", "0.265"],
  [9, "30.4", "27.1", "0.330", "0.009", "0.259"],
  [10, "39.9", "27.1", "0.330", "0.026", "0.289"],
];

export default function CasePage() {
  return (
    <article>
      <p className="meta">Case study · send this URL to hiring teams</p>
      <h1>A detection has to become a pose in the robot frame.</h1>
      <p className="lead">
        That is the job on a perception/integration seat: the camera is not the
        product. The product is a point the rest of the cell can trust, plus a
        motion loop that fails honestly.
      </p>
      <p>
        Public repo:{" "}
        <a href="https://github.com/Ailmhan/ros2-perception-target">
          github.com/Ailmhan/ros2-perception-target
        </a>
        . ROS 2 Jazzy, Ubuntu 24.04. MIT for this repository’s code. YOLOv8n
        weights remain Ultralytics AGPL.
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/ros2-perception-target">
          Open the repository
        </a>
        <a className="btn ghost" href="mailto:alimhannurekenov@gmail.com">
          Email the packet
        </a>
        <Link className="btn ghost" href="/work/ros2-perception-target/cell">
          Shareable cell
        </Link>
        <Link className="btn ghost" href="/work/ros2-perception-target/eval">
          Eval HUD
        </Link>
      </p>

      <CellExplainer />

      <video controls playsInline poster="/pick-cell.jpg" preload="metadata">
        <source src="/pick-cell.mp4" type="video/mp4" />
      </video>
      <p className="meta">RViz: 6-axis stand-in, PICK / PLACE markers, cup on the debug image</p>

      <div className="metrics four">
        <div>
          <b>31.5 ms</b>
          <span>mean image → PoseStamped (n=10, warm)</span>
        </div>
        <div>
          <b>28.9 ms</b>
          <span>YOLOv8n CPU inference (n=9)</span>
        </div>
        <div>
          <b>7800 ms</b>
          <span>mean pick cycle (10/10 completed)</span>
        </div>
        <div>
          <b>1.00 / 0.87</b>
          <span>P / R on 30 held-out stills</span>
        </div>
      </div>

      <h2>Graph</h2>
      <div className="pipeline">
        <div>
          <strong>Replay</strong>
          JPEG stream → <span className="mono">/camera/image_raw</span>
        </div>
        <div>
          <strong>Detect</strong>
          YOLOv8n, class cup only
        </div>
        <div>
          <strong>Pose</strong>
          pinhole point, TF <span className="mono">target</span>
        </div>
        <div>
          <strong>Policy</strong>
          workspace, snap z, IK + jitter
        </div>
        <div>
          <strong>Act</strong>
          joints, gripper, abort, diagnostics
        </div>
      </div>
      <pre>{`image_replay  →  /camera/image_raw + /camera/camera_info
detector      →  /perception/detections  (cup only)
              →  /perception/debug_image
target_tf     →  /perception/target      (PoseStamped, base_link)
              →  TF base_link → target
pick_place    →  PickPolicy.act()        (classical; not learned)
              →  /joint_states  /cell/state  /cell/cycle_ms
              →  /cell/abort  /diagnostics`}</pre>

      <h2>Policy (classical, not learned)</h2>
      <p>
        <span className="mono">PickPolicy</span> is <span className="mono">observe</span> /{" "}
        <span className="mono">act</span>: cup pose in <span className="mono">base_link</span>,
        current joints, gripper in; six arm joints and two finger positions out.
        Internals: workspace gate, N-frame stability, table-plane snap, closed-form
        IK with XY jitter retries, cosine joint interpolation, abort → home.
        Learned weights: none. A recruiter who hears “policy” here should read
        FSM + IK, not PPO.
      </p>
      <div className="scroll">
      <table>
        <thead>
          <tr>
            <th>Interface</th>
            <th>What it is</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="mono">/cell/state</td>
            <td>FSM: HOME, WAIT_TARGET, TO_APPROACH, TO_GRASP, LIFT, TO_PLACE, TO_HOME</td>
          </tr>
          <tr>
            <td className="mono">/cell/abort</td>
            <td>
              <span className="mono">std_srvs/Trigger</span> — interrupt and return home
            </td>
          </tr>
          <tr>
            <td className="mono">/diagnostics</td>
            <td>status, cycle count, ik_fails, aborts</td>
          </tr>
          <tr>
            <td className="mono">/cell/cycle_ms</td>
            <td>last home-to-home time</td>
          </tr>
        </tbody>
      </table>
      </div>
      <p>
        This launch file still runs classical <span className="mono">PickPolicy</span>.
        A learned residual was trained in a sister plant (
        <Link href="/work/ppo-pick">PPO, 400k steps, 0/20 place</Link>
        ). That does not replace this graph. Details in the repo:{" "}
        <a href="https://github.com/Ailmhan/ros2-perception-target/blob/main/docs/POLICY.md">
          docs/POLICY.md
        </a>
        .
      </p>

      <h2>Measurements (this machine)</h2>
      <p>
        Recorded 10 December 2026 on the machine that built the repo. Ubuntu
        24.04.5 LTS, ROS 2 Jazzy, Intel Xeon 4 cores, no GPU. Detector: YOLOv8n,
        Ultralytics 8.4.232, PyTorch 2.15.0+cpu, <strong>not fine-tuned</strong>,
        class cup only. Quote the warm table. A cold graph queued four frames at
        0.26–2.3 s.
      </p>
      <h3>Image → target (warm, 10 trials)</h3>
      <p className="meta">17:45 Asia/Almaty (UTC+5). Trial 1 has no inference sample.</p>
      <div className="scroll">
      <table>
        <thead>
          <tr>
            <th>trial</th>
            <th>e2e_ms</th>
            <th>inference_ms</th>
            <th>x (m)</th>
            <th>y (m)</th>
            <th>z (m)</th>
          </tr>
        </thead>
        <tbody>
          {trials.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <p>
        Mean image → PoseStamped: <strong>31.5 ms</strong> (min 26.4, max 39.9).
        Mean YOLOv8n inference (n=9): <strong>28.9 ms</strong>.
      </p>
      <h3>Pick cycles</h3>
      <p>
        Approach → grasp → lift → place → home. <strong>10 / 10</strong> completed.
        Every trial <strong>7800 ms</strong>. That is joint-space interpolation
        (six 1.2 s moves + two 0.2 s gripper dwells), not contact.
      </p>
      <h3>Held-out stills</h3>
      <p>
        30 Wikimedia / COCO stills. None used to train (we did not train). 15 cup,
        15 no-cup. TP/FP/FN/TN = 13 / 0 / 2 / 15. Precision 1.00, recall 0.87.
        Misses: a cappuccino still and a logo mug.
      </p>

      <h2>What this is not</h2>
      <ul className="not-list">
        <li>
          Not a real arm. <span>The URDF is a stand-in. No force, no commissioned cell.</span>
        </li>
        <li>
          Not the PPO plant.{" "}
          <span>
            This repo has no RL weights. PPO lives in cell-gym; it did not place.
          </span>
        </li>
        <li>
          Not Isaac Sim, Gazebo, or MoveIt.
        </li>
        <li>
          Not a depth camera.{" "}
          <span>Depth is a 10 cm mug prior; the policy then snaps to the table.</span>
        </li>
        <li>
          Not a live robot driver. <span>The camera is a JPEG replay.</span>
        </li>
      </ul>

      <h2>How a reviewer runs it</h2>
      <pre>{`# Ubuntu 24.04, ROS 2 Jazzy
pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu
pip install -r requirements.txt
python3 scripts/download_assets.py
colcon build --symlink-install --packages-select ros2_perception_target
ros2 launch ros2_perception_target perception_demo.launch.py
python3 -m pytest test -q`}</pre>
      <p>
        Copy-paste examples:{" "}
        <a href="https://github.com/Ailmhan/ros2-perception-target/blob/main/docs/EXAMPLES.md">
          docs/EXAMPLES.md
        </a>
        . Failure modes:{" "}
        <a href="https://github.com/Ailmhan/ros2-perception-target/blob/main/docs/RUNBOOK.md">
          docs/RUNBOOK.md
        </a>
        .
      </p>

      <h2>Why a hiring team should open it</h2>
      <p>
        You can clone it, run the launch file, and see a marker in the robot
        frame. That is the artifact that was missing from an AI-developer CV. If
        the seat is mechanical installation, this is the wrong person.
      </p>
      <div className="callout">
        This repository is new. History is not rewritten. Do not treat a
        one-day-old repo as years of cell work.
      </div>
      <hr />
      <p className="meta">
        I need sponsorship and I will relocate for an on-site role. Remote from
        Kazakhstan only covers a visa delay before I am on site, not a remote
        software job.
      </p>
    </article>
  );
}
