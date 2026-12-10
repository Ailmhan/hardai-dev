import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case: det-hold",
  description:
    "Hysteresis gate for 2D detections: N-frame stability, min score, lost-target timeout. Same rules as PickPolicy.observe_target.",
  openGraph: { images: ["/pick-cell.jpg"] },
};

export default function DetHoldCase() {
  return (
    <article>
      <p className="meta">Library · perception gate</p>
      <h1>A detection that jumps every frame is not a grasp.</h1>
      <p className="lead">
        Min score 0.35, two near frames, 3 cm proximity, two-second lost-target
        timeout. This is the gate inside the ROS pick cell, without the graph.
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/det-hold">
          github.com/Ailmhan/det-hold
        </a>
        <Link className="btn ghost" href="/work/pick-policy">
          Used by pick-policy
        </Link>
        <Link className="btn ghost" href="/work/ros2-perception-target">
          ROS case
        </Link>
      </p>
      <div className="metrics four">
        <div>
          <b>2 frames</b>
          <span>stable_frames default</span>
        </div>
        <div>
          <b>0.35</b>
          <span>min detector score</span>
        </div>
        <div>
          <b>3 cm</b>
          <span>near_m — jump resets the count</span>
        </div>
        <div>
          <b>2.0 s</b>
          <span>lost_target unlocks</span>
        </div>
      </div>
      <h2>Install</h2>
      <pre>{`pip install -e ".[dev]"
python -m pytest -q
printf '0.33 0.01 0.9 0.04\\n0.331 0.011 0.9 0.04\\n' | det-hold`}</pre>
      <h2>What this is not</h2>
      <ul className="not-list">
        <li>
          Not a tracker. <span>No SORT, no ByteTrack, no identity.</span>
        </li>
        <li>
          Not YOLO. <span>It only gates a stream of (x, y, score).</span>
        </li>
      </ul>
    </article>
  );
}
