import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case: plane-snap",
  description:
    "Table-plane snap versus bbox-height mug prior. Same depth story as the ROS pick cell. No depth camera.",
  openGraph: { images: ["/env_grasp.png"] },
};

export default function PlaneSnapCase() {
  return (
    <article>
      <p className="meta">Library · depth prior · no depth camera</p>
      <h1>Pinhole mug, then snap to the table.</h1>
      <p className="lead">
        Two numbers the cell actually uses: a 10 cm mug assumed in the bbox, then{" "}
        <span className="mono">PickPolicy</span> sets <span className="mono">z = 0.09 m</span>.
        There is no stereo and no RGB-D.
      </p>
      <p>
        <a className="btn" href="https://github.com/Ailmhan/plane-snap">
          github.com/Ailmhan/plane-snap
        </a>
        <Link className="btn ghost" href="/work/ros2-perception-target">
          ROS case
        </Link>
        <Link className="btn ghost" href="/work/tool-down-ik">
          IK at that z
        </Link>
      </p>
      <div className="metrics four">
        <div>
          <b>10 cm</b>
          <span>mug height prior</span>
        </div>
        <div>
          <b>0.09 m</b>
          <span>table plane the policy snaps to</span>
        </div>
        <div>
          <b>60°</b>
          <span>default horizontal FOV for fy</span>
        </div>
        <div>
          <b>640 px</b>
          <span>default image width</span>
        </div>
      </div>
      <h2>Install</h2>
      <pre>{`pip install -e ".[dev]"
python -m pytest -q
plane-snap 120`}</pre>
      <p>
        <span className="mono">plane-snap 120</span> prints pinhole Z for a 120 px
        bbox and the snapped table z.
      </p>
      <h2>What this is not</h2>
      <ul className="not-list">
        <li>
          Not a depth camera. <span>No RealSense, no stereo, no NeRF.</span>
        </li>
        <li>
          Not measured mug height. <span>10 cm is a prior, same as the ROS node.</span>
        </li>
      </ul>
    </article>
  );
}
