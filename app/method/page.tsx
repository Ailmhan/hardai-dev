import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Method" };

export default function MethodPage() {
  return (
    <article>
      <p className="meta">Method</p>
      <h1>Show the cell loop. Publish the curve. Do not inflate it.</h1>
      <p className="lead">
        Hiring teams in perception and integration ask whether a detection
        becomes a pose in the robot frame, whether the motion loop fails
        honestly, and whether a learned policy — if one exists — is measured.
      </p>
      <h2>Public pieces</h2>
      <ul>
        <li>
          <Link href="/work/ros2-perception-target">ROS 2 cell</Link> — detector
          → TF → classical <span className="mono">PickPolicy</span>. Cloneable
          perception proof. Recorded RViz, not a live 3D stand-in.
        </li>
        <li>
          <Link href="/work/cell-gym">cell-gym</Link> — Gymnasium / MuJoCo plant
          with the same observe / act contract.
        </li>
        <li>
          <Link href="/work/ppo-pick">PPO run</Link> — 400k CPU steps, return
          rose, place success 0/20. Classical 19/20 on that plant.
        </li>
        <li>
          <Link href="/work/anthro-arm">anthro-arm</Link> — 7-DOF anthropomorphic
          chain, not the pick-cell URDF. Reachable position ≠ reachable pose.
        </li>
        <li>
          <Link href="/work/panda-mink">panda-mink</Link> — mink collision IK on
          a Menagerie Panda versus a table. Upstream credited.
        </li>
        <li>
          <Link href="/work/shadow-curl">shadow-curl</Link> — mink fingertip IK
          on Shadow Hand E3M5. About a centimetre of residual. Upstream credited.
        </li>
      </ul>
      <h2>Policy</h2>
      <p>
        The cell already speaks observe / act. PPO fills the same boxes in
        residual-on-IK form and does not beat the FSM. Transferable ideas from
        Kevin Zakka’s mink / Playground stack, Lynch &amp; Park, and SB3 are
        written on <Link href="/method/policy">/method/policy</Link> and{" "}
        <Link href="/method/research">/method/research</Link>.
      </p>
      <h2>What goes public</h2>
      <ul>
        <li>Cloneable ROS 2 Jazzy code with a launch file and pytest.</li>
        <li>
          A Gymnasium env: <span className="mono">pip install</span> and{" "}
          <span className="mono">python train.py --dry-run</span>.
        </li>
        <li>Measured numbers with date and hardware, including failed pick rates.</li>
        <li>An explicit “what this is not” list on every case.</li>
      </ul>
      <h2>What does not go public</h2>
      <ul>
        <li>A production robot policy. There isn’t one.</li>
        <li>A dump of 50+ GitHub repos that are not this stack.</li>
        <li>Backdated git. Commits are dated when they landed.</li>
        <li>Isaac Sim as a substitute for a TF target you can echo.</li>
      </ul>
      <h2>Letters</h2>
      <p>
        Cold mail waits until public git has real commits across more than one
        day and the case URLs are stable. The letter must match the PPO JSON:
        algo, steps, reward, what failed. It must not say “I have not trained a
        robot policy” anymore — that line is obsolete as of this run.
      </p>
      <h2>Stack</h2>
      <p>
        ROS 2 Jazzy, Ubuntu 24.04, Ultralytics YOLOv8n, TF2. Env: MuJoCo 4,
        Gymnasium, SB3 PPO, CPU PyTorch. Site: Next.js 15 on Vercel.
      </p>
    </article>
  );
}
