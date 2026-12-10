import type { Metadata } from "next";
import Link from "next/link";
import { PandaPlot } from "@/components/PandaPlot";
import { PANDA } from "@/lib/panda";

export const metadata: Metadata = {
  title: "Case: Panda mink vs table",
  description:
    "Mink differential IK on a Menagerie Franka Panda. A circle that dips through a table: tracking vs collision clearance. Not a real Panda.",
  openGraph: { images: ["/panda-mink.png"] },
};

const mm = (m: number) => {
  const v = m * 1000;
  return `${v.toFixed(Math.abs(v) < 2 ? 2 : 0)} mm`;
};

export default function PandaMinkCase() {
  return (
    <article>
      <p className="meta">mink · daqp · Menagerie Franka Emika Panda</p>
      <h1>The circle goes through the table. Collision IK refuses it.</h1>
      <p className="lead">
        Kevin Zakka’s{" "}
        <a href="https://github.com/kevinzakka/mink">mink</a> on the{" "}
        <a href="https://github.com/google-deepmind/mujoco_menagerie/tree/main/franka_emika_panda">
          Menagerie Panda
        </a>
        . Same circle, two QPs: joint limits only, then a{" "}
        <span className="mono">CollisionAvoidanceLimit</span> between the hand
        geoms and a table. Without the limit the hand penetrates. With it,
        clearance holds and tracking on the dipping half is worse. That trade-off
        is the job on an integration seat.
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/panda-mink">
          github.com/Ailmhan/panda-mink
        </a>
        <Link className="btn ghost" href="/work/anthro-arm">
          Human-like arm (separate)
        </Link>
      </p>
      <img src="/panda-mink.png" alt="Franka Emika Panda, MuJoCo Menagerie still" />
      <p className="meta">Still from Menagerie. Not a lab Panda. Apache-2.0 assets, credited.</p>
      <div className="metrics four">
        <div>
          <b>{mm(PANDA.open.mean_err_m)}</b>
          <span>mean tracking, joint limits only</span>
        </div>
        <div>
          <b>{mm(PANDA.open.min_table_dist_m)}</b>
          <span>min hand–table distance, penetrates</span>
        </div>
        <div>
          <b>{mm(PANDA.collision.min_table_dist_m)}</b>
          <span>min distance with collision limit</span>
        </div>
        <div>
          <b>{mm(PANDA.collision.mean_err_m)}</b>
          <span>mean tracking with the limit</span>
        </div>
      </div>
      <h2>Hand height, clearance, tracking</h2>
      <PandaPlot />
      <p className="meta">
        Dotted line is table top z = {PANDA.table_top_z_m.toFixed(2)} m. 160 scored
        steps after a 40-step settle from the Menagerie home keyframe. This CPU.
        Not a Franka datasheet.
      </p>
      <h2>Install</h2>
      <pre>{`pip install -e ".[dev]"
python -m pytest -q
panda-mink`}</pre>
      <h2>What this is not</h2>
      <ul className="not-list">
        <li>
          Not a real Panda. <span>No Franka desk, no FCI, no commissioning.</span>
        </li>
        <li>
          Not mink’s stock example.{" "}
          <span>The metric is a colliding circle vs a table geom we added.</span>
        </li>
        <li>
          Not a motion plan. <span>Local QP, one velocity per 20 ms step.</span>
        </li>
      </ul>
    </article>
  );
}
