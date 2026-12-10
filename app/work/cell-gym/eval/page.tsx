import type { Metadata } from "next";
import Link from "next/link";
import { EvalHud } from "@/components/eval/EvalHud";

export const metadata: Metadata = {
  title: "Eval HUD: cell-gym",
  description:
    "Same eval HUD as the ROS cell: scripted 3D, RViz replay, PPO return, classical 19/20 vs PPO 0/20. No mocap.",
  openGraph: { images: ["/ppo_curve.png"] },
};

export default function CellGymEvalPage() {
  return (
    <article>
      <p className="meta">Shareable · /work/cell-gym/eval</p>
      <h1>Plant eval, same HUD.</h1>
      <p className="lead">
        The Gymnasium plant has no camera. This page still uses the ROS RViz
        recording as the “measured” slot so nothing looks like a lab we do not
        have. Place bars are the cell-gym numbers.
      </p>
      <p>
        <Link href="/work/cell-gym">Environment</Link>
        {" · "}
        <Link href="/work/ppo-pick">PPO run</Link>
        {" · "}
        <Link href="/work/ros2-perception-target/eval">ROS eval HUD</Link>
      </p>
      <EvalHud
        shareHref="/work/cell-gym/eval"
        kicker="CELL-GYM · PPO VS CLASSICAL"
      />
      <p className="meta">
        Caption on the HUD is the contract: kinematic attach, JPEG replay, no
        mocap.
      </p>
    </article>
  );
}
