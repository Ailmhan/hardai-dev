import type { Metadata } from "next";
import Link from "next/link";
import { WORK } from "@/lib/work";

export const metadata: Metadata = { title: "Work" };

export default function WorkIndex() {
  return (
    <article>
      <p className="meta">Work</p>
      <h1>The cell, the plant, the miss, and the libraries it is made of.</h1>
      <p className="lead">
        Perception cell, Gymnasium plant, one PPO run with a real curve, then the
        four pieces you can install without ROS: IK, detection hold, table snap,
        pick FSM. GitHub history is not rewritten. Nothing here is a commissioned
        arm.
      </p>
      {WORK.map((item) => (
        <Link className="card" href={item.href} key={item.href}>
          <img src={item.img} alt={item.alt} />
          <div>
            {item.tags.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
            <h2>{item.title}</h2>
            <p>{item.blurb}</p>
            <span className="btn">Open case →</span>
          </div>
        </Link>
      ))}
      <p>
        Recorded RViz (no live 3D):{" "}
        <Link href="/work/ros2-perception-target/cell">
          /work/ros2-perception-target/cell
        </Link>
        . Eval HUD (two mp4s + Plotly series):{" "}
        <Link href="/work/ros2-perception-target/eval">
          /work/ros2-perception-target/eval
        </Link>
        . Notes: <Link href="/method/research">/method/research</Link>.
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
