import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Work" };

export default function WorkIndex() {
  return (
    <article>
      <p className="meta">Work</p>
      <h1>Three public artifacts. Not a dump of fifty repos.</h1>
      <p className="lead">
        Perception cell, Gymnasium plant, one PPO run with a real curve. GitHub
        history is not rewritten. Nothing here is a commissioned arm.
      </p>
      <Link className="card" href="/work/ros2-perception-target">
        <img src="/pick-cell.jpg" alt="RViz pick cell" />
        <div>
          <span className="tag">ROS 2 Jazzy</span>
          <span className="tag">Perception</span>
          <span className="tag">Classical policy</span>
          <h2>Vision-guided pick cell</h2>
          <p>
            Detector → pose in <span className="mono">base_link</span> → FSM + IK
            pick. 31.5 ms image→pose. 10/10 scripted cycles. MIT code.
          </p>
          <span className="btn">Open case →</span>
        </div>
      </Link>
      <Link className="card" href="/work/ros2-perception-target/eval">
        <img src="/pick-cell.jpg" alt="RViz pick cell recording used as the measured slot" />
        <div>
          <span className="tag">Eval HUD</span>
          <span className="tag">No mocap</span>
          <span className="tag">JPEG replay</span>
          <h2>Dual-viewport eval</h2>
          <p>
            Scripted 3D + RViz recording, sim EE tracks, PPO return, classical
            19/20 vs PPO 0/20. Not a lab. Not 2.5 mm RMSE.
          </p>
          <span className="btn">Open HUD →</span>
        </div>
      </Link>
      <Link className="card" href="/work/cell-gym">
        <img src="/env_reset.png" alt="MuJoCo cell-gym plant" />
        <div>
          <span className="tag">Gymnasium</span>
          <span className="tag">MuJoCo</span>
          <span className="tag">Observe / act</span>
          <h2>Tabletop cup-pick env</h2>
          <p>
            Same contract as <span className="mono">PickPolicy</span>. Residual-on-IK.
            Classical 19/20 on this plant. Not the ROS cell.
          </p>
          <span className="btn">Open env →</span>
        </div>
      </Link>
      <Link className="card" href="/work/ppo-pick">
        <img src="/ppo_curve.png" alt="PPO learning curve" />
        <div>
          <span className="tag">PPO</span>
          <span className="tag">CPU</span>
          <span className="tag">Honest failure</span>
          <h2>PPO on CellPick-v0</h2>
          <p>
            400k steps, return −207 → +413, place 0/20. Classical still wins.
            Checkpoint 173 KB.
          </p>
          <span className="btn">Open curve →</span>
        </div>
      </Link>
      <p>
        Interactive 3D of the ROS cell (scripted 7.8 s cycle, not a real arm):{" "}
        <Link href="/work/ros2-perception-target/cell">
          /work/ros2-perception-target/cell
        </Link>
        . Eval HUD (sim + RViz, real series only):{" "}
        <Link href="/work/ros2-perception-target/eval">
          /work/ros2-perception-target/eval
        </Link>
        . Notes on what we actually read:{" "}
        <Link href="/method/research">/method/research</Link>.
      </p>
      <h2>Not listed here</h2>
      <ul>
        <li>Production RAG at Bilim Group — on the CV, not a public robot cell.</li>
        <li>CAI Concierge AI — company product, not this domain.</li>
        <li>An ESP32 talking display — built, not a robot, not this repository.</li>
      </ul>
    </article>
  );
}
