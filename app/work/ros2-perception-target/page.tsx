import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case: ROS 2 pick cell — HardAI",
};

export default function CasePage() {
  return (
    <article>
      <p className="meta">Case study · sent to hiring teams as-is</p>
      <h1>A detection has to become a pose in the robot frame.</h1>
      <p>
        That is the job on a perception/integration seat: the camera is not the
        product. The product is a point the rest of the cell can trust, plus a
        motion loop that fails honestly.
      </p>
      <p>
        Public repo:{" "}
        <a href="https://github.com/Ailmhan/ros2-perception-target">
          github.com/Ailmhan/ros2-perception-target
        </a>
        . ROS 2 Jazzy, Ubuntu 24.04.
      </p>
      <img
        src="/pick-cell.jpg"
        alt="RViz: 6-axis tabletop arm, PICK and PLACE, cup on the debug image"
        style={{ width: "100%", border: "1px solid #2a2c2f", margin: "24px 0" }}
      />
      <div className="metrics">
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
      </div>
      <h2>What runs</h2>
      <p>
        JPEG replay → off-the-shelf YOLOv8n (class cup, not fine-tuned) → pinhole
        point → TF <span className="mono">target</span> in{" "}
        <span className="mono">base_link</span>. A classical{" "}
        <span className="mono">PickPolicy</span> (<span className="mono">observe</span> /{" "}
        <span className="mono">act</span>) snaps z to the table plane, rejects
        out-of-workspace detections, retries IK with XY jitter, interpolates
        joints, and can abort to home. Diagnostics on{" "}
        <span className="mono">/diagnostics</span>. Abort:{" "}
        <span className="mono">/cell/abort</span>.
      </p>
      <h2>What this is not</h2>
      <ul>
        <li>Not a real arm. The URDF is a stand-in. No force, no commissioned cell.</li>
        <li>Not a trained policy. No RL, no imitation checkpoint.</li>
        <li>Not Isaac Sim, Gazebo, or MoveIt.</li>
        <li>Not a depth camera. Depth is a 10 cm mug prior; the policy then snaps to the table.</li>
      </ul>
      <h2>Held-out stills</h2>
      <p>
        30 frames that were not used to train anything (we did not train).
        Precision 1.00, recall 0.87 (13 / 0 / 2 / 15). Misses: a cappuccino
        still and a logo mug.
      </p>
      <h2>Why a hiring team should open it</h2>
      <p>
        You can clone it, run the launch file, and see a marker in the robot
        frame. That is the artifact that was missing from an AI-developer CV.
        If the seat is mechanical installation, this is the wrong person.
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/ros2-perception-target">
          Open the repository
        </a>
      </p>
      <hr />
      <p className="meta">
        I need sponsorship and I will relocate for an on-site role. Remote from
        Kazakhstan only covers a visa delay before I am on site, not a remote
        software job.
      </p>
    </article>
  );
}
