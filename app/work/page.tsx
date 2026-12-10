import type { Metadata } from "next";
import Link from "next/link";
import { WORK } from "@/lib/work";

export const metadata: Metadata = { title: "Work" };

export default function WorkIndex() {
  return (
    <article>
      <p className="meta">Work</p>
      <h1>Perception loop first. Then kinematics that are not that cell.</h1>
      <p className="lead">
        The ROS pick cell is the perception artifact. The 7-DOF arm, the Panda
        table IK, and the Shadow Hand are different stacks — not slices of that
        cell. GitHub history is not rewritten. Nothing here is a commissioned
        robot.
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
        Recorded RViz:{" "}
        <Link href="/work/ros2-perception-target/cell">
          /work/ros2-perception-target/cell
        </Link>
        . Eval HUD:{" "}
        <Link href="/work/ros2-perception-target/eval">
          /work/ros2-perception-target/eval
        </Link>
        .
      </p>
      <h2>Not listed here</h2>
      <ul>
        <li>Production RAG at Bilim Group — on the CV, not a public robot cell.</li>
        <li>CAI Concierge AI — company product, not this domain.</li>
        <li>An ESP32 talking display — built, not a robot, not this repository.</li>
        <li>
          pick-policy / tool-down-ik / det-hold / plane-snap — cell slices, not
          case studies. cassie-pd — a PD-versus-drop driver, not a walk, not
          listed.
        </li>
      </ul>
    </article>
  );
}
