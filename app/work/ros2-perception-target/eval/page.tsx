import type { Metadata } from "next";
import Link from "next/link";
import { EvalHud } from "@/components/eval/EvalHud";

export const metadata: Metadata = {
  title: "Eval HUD: Pick 7.8",
  description:
    "Dual-viewport eval of the scripted ROS pick cell. Two RViz recordings on Vercel CDN. No mocap, no measured arm. Numbers from 45619fa and cell-gym da6365c.",
  openGraph: { images: ["/pick-cell.jpg"] },
};

export default function EvalPage() {
  return (
    <article>
      <p className="meta">Shareable · /work/ros2-perception-target/eval</p>
      <h1>The cell, as an eval HUD.</h1>
      <p className="lead">
        Same visual language as a mocap lab bench — split recordings, tracks,
        time series — using only numbers this packet actually has. There is no
        real arm and no marker RMSE.
      </p>
      <p>
        <Link href="/work/ros2-perception-target">Case study</Link>
        {" · "}
        <Link href="/work/ros2-perception-target/cell">Product card</Link>
        {" · "}
        <Link href="/work/ppo-pick">PPO numbers</Link>
        {" · "}
        <a href="https://github.com/Ailmhan/ros2-perception-target">ROS repo</a>
        {" · "}
        <a href="https://github.com/Ailmhan/cell-gym">cell-gym</a>
      </p>
      <EvalHud shareHref="/work/ros2-perception-target/eval" />
      <h2>What is real on this page</h2>
      <ul>
        <li>
          ROS cycle <strong>7800 ms</strong>, image→pose <strong>31.5 ms</strong>,
          P/R <strong>1.00 / 0.87</strong> —{" "}
          <span className="mono">ros2-perception-target @ 45619fa</span>.
        </li>
        <li>
          Warm-table pose and latency (n=10 stills). Trial 2{" "}
          <span className="mono">(0.330, 0.009)</span> drives the scripted pick.
        </li>
        <li>
          PPO return −207 → +413, place <strong>0 / 20</strong>; classical{" "}
          <strong>19 / 20</strong> — <span className="mono">cell-gym @ da6365c</span>.
        </li>
        <li>
          Both panes: RViz mp4s on this site (pick-cell.mp4, rviz-demo.mp4),
          cached at Vercel’s edge. Bottom tracks: forward kinematics of the
          published URDF stand-in, Plotly 2D.
        </li>
      </ul>
      <h2>What is not here</h2>
      <ul className="not-list">
        <li>
          Not mocap. <span>No optical markers, no 2.5 mm RMSE, no clip stats.</span>
        </li>
        <li>
          Not a measured cell.{" "}
          <span>The right pane is RViz of a JPEG replay, labeled as such.</span>
        </li>
        <li>
          Not a Franka photo. <span>No stock lab implying hardware we do not have.</span>
        </li>
        <li>
          Not contact. <span>Grasp in gym is kinematic attach. ROS motion is joint interpolation.</span>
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
