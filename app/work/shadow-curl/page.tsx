import type { Metadata } from "next";
import Link from "next/link";
import { ShadowPlot } from "@/components/ShadowPlot";

export const metadata: Metadata = {
  title: "Case: Shadow Hand curl",
  description:
    "Scripted fist curl on Shadow Hand E3M5 from MuJoCo Menagerie. Not a grasp policy, not a real hand.",
  openGraph: { images: ["/shadow-hand.png"] },
};

export default function ShadowCurlCase() {
  return (
    <article>
      <p className="meta">MuJoCo · Menagerie · Shadow Robot Company assets</p>
      <h1>A dexterous hand we did not design. A curl we did write.</h1>
      <p className="lead">
        The MJCF is the E3M5 right hand from{" "}
        <a href="https://github.com/google-deepmind/mujoco_menagerie/tree/main/shadow_hand">
          google-deepmind/mujoco_menagerie
        </a>
        , originally Shadow Robot Company, Apache 2.0. This repo vendors that
        model and ramps the finger position actuators into a fist.
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/shadow-curl">
          github.com/Ailmhan/shadow-curl
        </a>
        <Link className="btn ghost" href="/work/anthro-arm">
          7-DOF arm
        </Link>
      </p>
      <img src="/shadow-hand.png" alt="Shadow Hand E3M5, MuJoCo Menagerie still" />
      <p className="meta">Still from Menagerie. Not a photo of hardware we have.</p>
      <div className="metrics four">
        <div>
          <b>20</b>
          <span>position actuators</span>
        </div>
        <div>
          <b>30</b>
          <span>DoF (nq 31 with the free object)</span>
        </div>
        <div>
          <b>2 ms</b>
          <span>Menagerie timestep</span>
        </div>
        <div>
          <b>1.5 s</b>
          <span>scripted curl, hold after 0.4 s</span>
        </div>
      </div>
      <h2>|ctrl| while the fingers close</h2>
      <ShadowPlot />
      <h2>Install</h2>
      <pre>{`pip install -e ".[dev]"
python -m pytest -q
shadow-curl`}</pre>
      <h2>What this is not</h2>
      <ul className="not-list">
        <li>
          Not a grasp policy. <span>Open-loop ramp of ctrlrange high. No object success metric.</span>
        </li>
        <li>
          Not our CAD. <span>Credit Shadow Robot Company and DeepMind Menagerie.</span>
        </li>
        <li>
          Not a real hand. <span>No tactile, no tendon hardware, no teleop.</span>
        </li>
      </ul>
    </article>
  );
}
