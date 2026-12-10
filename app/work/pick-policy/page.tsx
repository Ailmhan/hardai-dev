import type { Metadata } from "next";
import Link from "next/link";
import { CellVideo } from "@/components/CellVideo";

export const metadata: Metadata = {
  title: "Case: pick-policy",
  description:
    "Classical observe/act pick FSM without ROS. Workspace gate, table snap, closed-form IK, abort. Same rules as the ROS PickPolicy.",
  openGraph: { images: ["/pick-cell.jpg"] },
};

export default function PickPolicyCase() {
  return (
    <article>
      <p className="meta">Library · pip install · no ROS</p>
      <h1>The policy as a package. Still not trained.</h1>
      <p className="lead">
        Same observe / act boxes the ROS node uses. Workspace gate, N-frame hold,
        table-plane snap, closed-form IK with XY jitter, abort → home. You can
        run a cycle with <span className="mono">pick-policy</span> and get JSON.
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/pick-policy">
          github.com/Ailmhan/pick-policy
        </a>
        <Link className="btn ghost" href="/work/ros2-perception-target">
          ROS cell
        </Link>
        <Link className="btn ghost" href="/work/tool-down-ik">
          IK
        </Link>
      </p>
      <CellVideo
        src="/pick-cell.mp4"
        poster="/pick-cell.jpg"
        autoPlay
        preload="auto"
        caption="What the FSM is driving in RViz · JPEG replay · Vercel CDN"
      />
      <div className="metrics four">
        <div>
          <b>~7.6 s</b>
          <span>six 1.2 s moves + two 0.2 s gripper dwells</span>
        </div>
        <div>
          <b>0 weights</b>
          <span>no RL, no imitation, no checkpoint</span>
        </div>
        <div>
          <b>abort</b>
          <span>interrupt → home, same as /cell/abort</span>
        </div>
        <div>
          <b>trial 2</b>
          <span>CLI default cup XY 0.330, 0.009 m</span>
        </div>
      </div>
      <h2>Install</h2>
      <pre>{`pip install -e ".[dev]"
python -m pytest -q
pick-policy`}</pre>
      <h2>What this is not</h2>
      <ul className="not-list">
        <li>
          Not a learned policy. <span>The PPO run lives in cell-gym and did not place.</span>
        </li>
        <li>
          Not the ROS graph.{" "}
          <span>No TF, no topics. The ROS node is a thin I/O shell over this FSM.</span>
        </li>
        <li>
          Not contact. <span>Interpolation only. Same as the 7800 ms ROS cycle.</span>
        </li>
      </ul>
    </article>
  );
}
