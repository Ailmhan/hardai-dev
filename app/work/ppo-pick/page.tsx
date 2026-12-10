import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case: PPO cup-pick",
  description:
    "SB3 PPO, 400k CPU steps on CellPick-v0. Return −207 → +413. Place success 0/20. Classical PickPolicy 19/20. Not a production policy.",
  openGraph: { images: ["/ppo_curve.png"] },
};

export default function PpoPickCase() {
  return (
    <article>
      <p className="meta">Case study · RL · 10 Dec 2026</p>
      <h1>PPO learned a curve. It did not learn to place.</h1>
      <p className="lead">
        Stable-Baselines3 PPO on <span className="mono">CellPick-v0</span>, dense
        residual-on-IK, CPU only. Four hundred thousand steps. The cup never
        landed on the pad under the learned policy. The classical baseline still
        wins. That is the publishable result — not a SOTA humanoid.
      </p>
      <p>
        Code and zip:{" "}
        <a href="https://github.com/Ailmhan/cell-gym">github.com/Ailmhan/cell-gym</a>
        {" · "}
        <Link href="/work/cell-gym">environment</Link>
        {" · "}
        <Link href="/method/research">notes</Link>
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/cell-gym/blob/main/results/ppo_metrics.json">
          Open the metrics JSON
        </a>
        <Link className="btn ghost" href="/work/cell-gym">
          Gymnasium env
        </Link>
        <Link className="btn ghost" href="/work/cell-gym/eval">
          Eval HUD
        </Link>
      </p>

      <div className="metrics four">
        <div>
          <b>400k</b>
          <span>PPO steps, 303 s, 1323 fps, no GPU</span>
        </div>
        <div>
          <b>−207 → +413</b>
          <span>dense episode return (first 20 / last 40)</span>
        </div>
        <div>
          <b>0 / 20</b>
          <span>PPO place, deterministic eval</span>
        </div>
        <div>
          <b>19 / 20</b>
          <span>classical PickPolicy on the same plant</span>
        </div>
      </div>

      <img
        src="/ppo_curve.png"
        alt="PPO learning curve: dense episode return rising from about −200 to +400 over 400k steps"
        style={{ width: "100%", border: "1px solid var(--line)", margin: "8px 0 12px" }}
      />
      <p className="meta">
        SB3 Monitor, 4 DummyVecEnv workers, seed 0. Shaped reward, not sparse
        success. Sparse success during training: 0.
      </p>

      <h2>What failed</h2>
      <p>
        Shaped return paid for being near the cup and for holding. Deterministic
        eval: <strong>10 / 20 still holding</strong> at the 250-step timeout. Mean
        cup → place 0.14 m (random residual 0.39 m). The policy got closer. It
        did not open on the pad. Calling this a pick policy would be a lie.
      </p>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Agent</th>
              <th>n</th>
              <th>Place</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>PPO <span className="mono">MlpPolicy</span></td>
              <td>20</td>
              <td>0.00</td>
              <td>400k steps, residual-on-IK, dense</td>
            </tr>
            <tr>
              <td>Random residual</td>
              <td>10</td>
              <td>0.00</td>
              <td>same action space</td>
            </tr>
            <tr>
              <td>Classical <span className="mono">PickPolicy</span></td>
              <td>20</td>
              <td>0.95</td>
              <td>FSM + IK; one attach miss published</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>What we did not claim</h2>
      <ul className="not-list">
        <li>
          Not a production policy.{" "}
          <span>No cell will run these weights.</span>
        </li>
        <li>
          Not sim-to-real. <span>There is no real arm.</span>
        </li>
        <li>
          Not HER / SAC on Fetch or panda-gym.{" "}
          <span>PPO on a sparse pick is expected to fail; we trained dense and still did not place.</span>
        </li>
        <li>
          Not a humanoid. <span>Tabletop stand-in, six joints, one cup.</span>
        </li>
      </ul>

      <h2>Reproduce</h2>
      <pre>{`pip install -e ".[dev]"
python train.py --algo ppo --timesteps 400000 --n-envs 4 --seed 0
# or load the zip
python -c "from stable_baselines3 import PPO; from train import eval_success; \
print(eval_success(PPO.load('results/ppo_cellpick.zip'), n=20, seed=0))"`}</pre>
      <p>
        Checkpoint is 173 KB. Hardware: Ubuntu CPU VM, Python 3.12, PyTorch
        2.15 CPU, SB3 2.9.2, MuJoCo 4.1. No GPU, no Isaac.
      </p>
      <hr />
      <p className="meta">
        I need sponsorship and I will relocate for an on-site role.
      </p>
    </article>
  );
}
