import type { Metadata } from "next";
import Link from "next/link";
import { CellExplainer } from "@/components/cell/CellExplainer";

export const metadata: Metadata = {
  title: "Interactive pick cell",
  description:
    "Scripted 7.8 s pick cycle: JPEG replay, YOLOv8n cup, TF target, classical FSM+IK. URDF stand-in, not a real robot.",
  openGraph: { images: ["/pick-cell.jpg"] },
};

export default function CellPage() {
  return (
    <article>
      <p className="meta">Shareable · /work/ros2-perception-target/cell</p>
      <h1>The cell, as a product card.</h1>
      <p className="lead">
        Same numbers as the case study. Play, orbit, abort. This is a URDF
        stand-in driven by the measured cycle — not a commissioned arm and not a
        trained policy.
      </p>
      <p>
        <Link href="/work/ros2-perception-target">Case study</Link>
        {" · "}
        <Link href="/work/ros2-perception-target/eval">Eval HUD</Link>
        {" · "}
        <a href="https://github.com/Ailmhan/ros2-perception-target">Repository</a>
        {" · "}
        <Link href="/method/policy">How policy is used here</Link>
      </p>
      <CellExplainer shareHref="/work/ros2-perception-target/cell" />
    </article>
  );
}
