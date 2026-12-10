import type { Metadata } from "next";
import Link from "next/link";
import { PolicyCompare } from "@/components/method/PolicyCompare";

export const metadata: Metadata = {
  title: "Policy: classical vs PPO",
  description:
    "PickPolicy is FSM+IK on the ROS cell. A PPO residual was trained in cell-gym: 400k steps, 0/20 place. Same observe/act boxes.",
};

export default function PolicyPage() {
  return (
    <article>
      <p className="meta">Method · policy</p>
      <h1>Classical observe / act. PPO filled the same boxes and lost.</h1>
      <p className="lead">
        On the ROS cell, “policy” means <span className="mono">PickPolicy</span>:
        a finite-state pick with inverse kinematics. In{" "}
        <Link href="/work/cell-gym">cell-gym</Link> the same boxes take a
        residual-on-IK action. PPO was actually trained. It did not place.
      </p>

      <h2>What runs</h2>
      <p>
        Observation: cup <span className="mono">PoseStamped</span> in{" "}
        <span className="mono">base_link</span>, current joints, gripper. Action:
        six arm joints and two finger positions. Internals: workspace gate,
        N-frame stability, table-plane snap, closed-form IK with XY jitter,
        cosine interpolation, abort → home. Live topics:{" "}
        <span className="mono">/cell/state</span>,{" "}
        <span className="mono">/cell/cycle_ms</span>,{" "}
        <span className="mono">/cell/abort</span>,{" "}
        <span className="mono">/diagnostics</span>. Details:{" "}
        <a href="https://github.com/Ailmhan/ros2-perception-target/blob/main/docs/POLICY.md">
          docs/POLICY.md
        </a>
        .
      </p>
      <PolicyCompare />

      <h2>Why this, for these seats</h2>
      <p>
        The EU roles this campaign targets are perception and integration, not
        “RL engineer.” The ROS cell still runs FSM + IK. The honest extra
        artifact is a Gymnasium plant plus a PPO curve whose place rate is{" "}
        <strong>0 / 20</strong>. That does not contradict the letter if the
        letter quotes those numbers. It would, if we claimed a production
        policy. Details: <Link href="/work/ppo-pick">/work/ppo-pick</Link>.
      </p>

      <h2>What transfers from humanoid / RL literature</h2>
      <p>
        “Modern Humanoid Robotics by Kavin” does not resolve to a titled book or
        course. The nearest public stack is <strong>Kevin Zakka</strong> (UC
        Berkeley): mink (differential IK), MuJoCo Playground, Menagerie, and a
        2026 thesis on the sim-to-real pipeline. Rigid-body kinematics on the CV
        is already <strong>Lynch &amp; Park, Modern Robotics</strong> — a
        different book.         Five ideas transferred; PPO was then trained on the residual box:
      </p>
      <ol>
        <li>
          <strong>Observation and action are a contract.</strong> Playground-style
          environments name π(obs)→act before they name an algorithm. This cell
          already does: pose + joints + gripper in, joints + fingers out. A
          learned policy would plug into the same boxes.
        </li>
        <li>
          <strong>Classical IK is a base policy, not a substitute for residual learning later.</strong>{" "}
          Residual control (e.g. PianoMime, Johannink et al.) writes{" "}
          <span className="mono">a = IK(g) + π_θ(s)</span>. Closed-form tool-down
          IK is what the ROS cell runs. π_θ was trained in cell-gym (PPO, 400k
          steps) and did not place.
        </li>
        <li>
          <strong>Abort is part of the action, not a slide.</strong> Humanoid
          stacks wrap learned outputs with PD, workspace limits, and fall /
          recovery. This cell exposes <span className="mono">/cell/abort</span>{" "}
          and counts <span className="mono">ik_fails</span>. A learned π would
          still sit behind that channel.
        </li>
        <li>
          <strong>Sim proves a graph. A cell question asks something else.</strong>{" "}
          Zakka’s thesis is blunt: reproducing sim-to-real is mostly
          infrastructure and model fidelity, not the algorithm on top. This
          JPEG replay and URDF stand-in prove detector → TF → FSM. They do not
          prove contact, calibration, or a commissioned cell.
        </li>
        <li>
          <strong>Named frames beat a clever controller.</strong> mink’s everyday
          move is a frame task (track this pose in this frame) plus limits.
          Lynch &amp; Park is the textbook for that language. Everyday cell mode
          here is vertical grasp, no redundancy search, no MoveIt — IK miss is
          a diagnostic, not a crash.
        </li>
      </ol>

      <h2>What was rejected</h2>
      <ul className="not-list">
        <li>
          Calling the PPO zip a production policy or a humanoid.{" "}
          <span>
            Weights exist in cell-gym (173 KB). Place 0/20. No Isaac.
          </span>
        </li>
        <li>
          Whole-body locomotion or Atlas-style WBC.{" "}
          <span>Wrong product, wrong seat, no robot.</span>
        </li>
        <li>
          Claiming mink or MuJoCo Playground runs here.{" "}
          <span>Ideas transferred. Libraries not imported.</span>
        </li>
        <li>
          Treating JPEG + URDF as sim-to-real.{" "}
          <span>There is no real arm to transfer to.</span>
        </li>
      </ul>

      <h2>Sources, not coursework claims</h2>
      <p>
        These are references for the ideas above, not a certificate. I have not
        interned with Zakka’s group and I have not shipped a humanoid.
      </p>
      <ul>
        <li>
          <a href="https://kzakka.com/">Kevin Zakka</a> — mink, MuJoCo Playground,
          Menagerie.
        </li>
        <li>
          Kevin Zakka,{" "}
          <a href="https://www2.eecs.berkeley.edu/Pubs/TechRpts/2026/EECS-2026-163.html">
            From Simulation to Reality
          </a>
          , UCB/EECS-2026-163.
        </li>
        <li>
          Lynch &amp; Park, <em>Modern Robotics</em> — already on the CV for
          textbook kinematics.
        </li>
        <li>
          Residual RL as a pattern (Johannink et al.; residual + IK in PianoMime)
          — cited as an interface idea, not as a result I produced.
        </li>
      </ul>

      <p>
        <Link href="/work/ros2-perception-target/cell">Interactive cell</Link>
        {" · "}
        <Link href="/work/cell-gym">Env</Link>
        {" · "}
        <Link href="/work/ppo-pick">PPO</Link>
        {" · "}
        <Link href="/method/research">Notes</Link>
      </p>
    </article>
  );
}
