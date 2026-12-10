import type { Metadata } from "next";
import Link from "next/link";
import { ShadowPlot } from "@/components/ShadowPlot";
import { SHADOW } from "@/lib/shadow";

export const metadata: Metadata = {
  title: "Case: Shadow Hand fingertip IK",
  description:
    "Mink fingertip Cartesian IK on Shadow Hand E3M5 from MuJoCo Menagerie. Not a grasp policy, not a real hand.",
  openGraph: { images: ["/shadow-hand.png"] },
};

export default function ShadowCurlCase() {
  const meanMm = (SHADOW.final_mean_err_m * 1000).toFixed(0);
  const startMm = (SHADOW.start_mean_err_m * 1000).toFixed(0);
  const thumbMm = (SHADOW.final_per_finger_m.rh_thdistal * 1000).toFixed(0);
  return (
    <article>
      <p className="meta">mink · Menagerie · Shadow Robot Company assets</p>
      <h1>Five fingertips. A scripted pinch. About a centimetre left.</h1>
      <p className="lead">
        The MJCF is the E3M5 right hand from{" "}
        <a href="https://github.com/google-deepmind/mujoco_menagerie/tree/main/shadow_hand">
          google-deepmind/mujoco_menagerie
        </a>
        , originally Shadow Robot Company, Apache 2.0. This repo vendors that
        model and runs mink+daqp on the five distal phalanges. Mean error{" "}
        {startMm} mm → {meanMm} mm. The thumb is the worst ({thumbMm} mm). Not a
        grasp success metric.
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/shadow-curl">
          github.com/Ailmhan/shadow-curl
        </a>
        <Link className="btn ghost" href="/work/panda-mink">
          Panda mink
        </Link>
      </p>
      <img src="/shadow-hand.png" alt="Shadow Hand E3M5, MuJoCo Menagerie still" />
      <p className="meta">Still from Menagerie. Not a photo of hardware we have.</p>
      <div className="metrics four">
        <div>
          <b>{startMm} → {meanMm} mm</b>
          <span>mean fingertip error, 120 steps</span>
        </div>
        <div>
          <b>{thumbMm} mm</b>
          <span>thumb residual, worst finger</span>
        </div>
        <div>
          <b>{SHADOW.n_actuator}</b>
          <span>position actuators on the MJCF</span>
        </div>
        <div>
          <b>{SHADOW.n_dof}</b>
          <span>DoF (nq 31 with the free object)</span>
        </div>
      </div>
      <h2>Mean fingertip error</h2>
      <ShadowPlot />
      <h2>Install</h2>
      <pre>{`pip install -e ".[dev]"
python -m pytest -q
shadow-curl`}</pre>
      <h2>What this is not</h2>
      <ul className="not-list">
        <li>
          Not a grasp policy. <span>Scripted Cartesian pinch. No object, no success rate.</span>
        </li>
        <li>
          Not our CAD. <span>Credit Shadow Robot Company and DeepMind Menagerie.</span>
        </li>
        <li>
          Not millimetre-accurate. <span>Coupling and joint limits remain. This CPU.</span>
        </li>
      </ul>
    </article>
  );
}
