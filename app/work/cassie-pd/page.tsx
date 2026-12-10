import type { Metadata } from "next";
import Link from "next/link";
import { CassiePlot } from "@/components/CassiePlot";

export const metadata: Metadata = {
  title: "Case: Cassie PD hold",
  description:
    "Computed-torque PD on Agility Cassie (MuJoCo Menagerie) versus zero torque. Not a walk, not a real robot.",
  openGraph: { images: ["/cassie.png"] },
};

export default function CassiePdCase() {
  return (
    <article>
      <p className="meta">MuJoCo · Menagerie · Agility Robotics assets</p>
      <h1>Cassie falls. PD falls slower. That is the result.</h1>
      <p className="lead">
        Ten motors, computed-torque PD on the reset pose, versus the same model
        with zero torque. Model from{" "}
        <a href="https://github.com/google-deepmind/mujoco_menagerie/tree/main/agility_cassie">
          mujoco_menagerie/agility_cassie
        </a>
        . At 0.5 s the pelvis has dropped <strong>0.20 m</strong> with PD and{" "}
        <strong>0.83 m</strong> open-loop. Not a walking controller.
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/cassie-pd">
          github.com/Ailmhan/cassie-pd
        </a>
        <Link className="btn ghost" href="/work/shadow-curl">
          Shadow Hand
        </Link>
      </p>
      <img src="/cassie.png" alt="Agility Cassie, MuJoCo Menagerie still" />
      <p className="meta">Still from Menagerie. Not a lab Cassie.</p>
      <div className="metrics four">
        <div>
          <b>10</b>
          <span>motors</span>
        </div>
        <div>
          <b>0.20 m</b>
          <span>PD pelvis drop at 0.5 s</span>
        </div>
        <div>
          <b>0.83 m</b>
          <span>zero-torque drop at 0.5 s</span>
        </div>
        <div>
          <b>0.5 ms</b>
          <span>Menagerie timestep</span>
        </div>
      </div>
      <h2>Pelvis height</h2>
      <CassiePlot />
      <h2>Install</h2>
      <pre>{`pip install -e ".[dev]"
python -m pytest -q
cassie-pd`}</pre>
      <h2>What this is not</h2>
      <ul className="not-list">
        <li>
          Not a walk. <span>No gait, no RL, no capture-point. It delays a fall.</span>
        </li>
        <li>
          Not our robot. <span>Credit Agility Robotics and DeepMind Menagerie.</span>
        </li>
        <li>
          Not hardware. <span>No real Cassie, no motion capture.</span>
        </li>
      </ul>
    </article>
  );
}
