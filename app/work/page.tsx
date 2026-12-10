import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Work" };

export default function WorkIndex() {
  return (
    <article>
      <p className="meta">Work</p>
      <h1>Public artifacts, not a dump of private repos.</h1>
      <p className="lead">
        One case study is live. More will be added only when they are cloneable
        and measured. GitHub history is not rewritten.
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
      <p>
        Interactive 3D of the same cell (scripted 7.8 s cycle, not a real arm):{" "}
        <Link href="/work/ros2-perception-target/cell">
          /work/ros2-perception-target/cell
        </Link>
        .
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
