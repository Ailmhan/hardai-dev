import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Research notes",
  description:
    "Papers and tools actually used on cell-gym and the ROS cell — not an arXiv dump.",
};

export default function ResearchPage() {
  return (
    <article>
      <p className="meta">Method · research</p>
      <h1>Notes tied to what ran. Not a fake bibliography.</h1>
      <p className="lead">
        Six items we installed, copied a convention from, or used as an
        interface idea. Full write-up:{" "}
        <a href="https://github.com/Ailmhan/cell-gym/blob/main/docs/RESEARCH.md">
          cell-gym/docs/RESEARCH.md
        </a>
        .
      </p>

      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Source</th>
              <th>In this packet</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>MuJoCo (Todorov / DeepMind)</td>
              <td>The simulator. MJCF of the stand-in. CPU.</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Gymnasium (Farama)</td>
              <td>
                <span className="mono">CellPick-v0</span> / Sparse
              </td>
            </tr>
            <tr>
              <td>3</td>
              <td>SB3 PPO (Raffin; Schulman 2017)</td>
              <td>400k steps, curve, 0/20 place</td>
            </tr>
            <tr>
              <td>4</td>
              <td>
                panda-gym (Gallouédec et al.) MIT
              </td>
              <td>25 Hz, 5 cm delta, sparse/dense. Not a Panda fork.</td>
            </tr>
            <tr>
              <td>5</td>
              <td>Lynch &amp; Park, Modern Robotics</td>
              <td>Closed-form tool-down IK. Already on the CV.</td>
            </tr>
            <tr>
              <td>6</td>
              <td>
                Kevin Zakka — mink, Playground,{" "}
                <a href="https://www2.eecs.berkeley.edu/Pubs/TechRpts/2026/EECS-2026-163.html">
                  UCB/EECS-2026-163
                </a>
              </td>
              <td>Ideas only. Libraries not imported.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Residual-on-IK as an interface (Johannink et al.; PianoMime) is how the
        action is factored. We did not reproduce those papers.
      </p>

      <h2>What transferred</h2>
      <ol>
        <li>
          Observe / act is a named contract before it is an algorithm.
        </li>
        <li>
          Classical IK is the base; π_θ is a residual. PPO fills that residual.
          It did not beat the FSM.
        </li>
        <li>
          Sim proves a loop. It does not prove a cell. Zakka is blunt about that;
          we kept the sentence.
        </li>
      </ol>

      <h2>What we did not run</h2>
      <ul className="not-list">
        <li>
          mink, Playground JAX, Menagerie as the plant.{" "}
          <span>Read, not imported.</span>
        </li>
        <li>
          Isaac, Orbit, ManiSkill, robosuite.{" "}
          <span>GPU / install blockers on this CPU VM. Not a slide.</span>
        </li>
        <li>
          HER + SAC on Fetch or PandaPickAndPlace.{" "}
          <span>
            Known sparse-pick recipe. We trained PPO on <em>this</em> cell instead.
          </span>
        </li>
        <li>
          A humanoid. <span>Wrong product, no robot.</span>
        </li>
      </ul>

      <p>
        <Link href="/work/cell-gym">Environment</Link>
        {" · "}
        <Link href="/work/ppo-pick">PPO case</Link>
        {" · "}
        <Link href="/method/policy">Policy split</Link>
        {" · "}
        <Link href="/work/ros2-perception-target">ROS 2 cell</Link>
      </p>
    </article>
  );
}
