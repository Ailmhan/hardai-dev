import { CellVideo } from "@/components/CellVideo";
import { GYM_SHA, GYM_URL, ROS_SHA, ROS_URL } from "@/lib/eval/series";
import { RealSeries } from "./RealSeries";
import { SimTracks } from "./SimTracks";

type Props = {
  shareHref?: string;
  kicker?: string;
};

export function EvalHud({
  shareHref = "/work/ros2-perception-target/eval",
  kicker = "ROS-2 JAZZY · EVAL HUD",
}: Props) {
  return (
    <section className="evalhud" aria-label="Pick-cell eval HUD">
      <header className="evalhud-head">
        <div className="evalhud-head-l">
          <span className="evalhud-pill">HardAI</span>
          <span className="evalhud-pill accent">Eval</span>
          <span className="evalhud-kicker">{kicker}</span>
        </div>
        <div className="evalhud-head-r">RVIZ RECORDINGS · JPEG REPLAY · NO MOCAP</div>
      </header>

      <div className="evalhud-title">
        <div>
          <h2>Pick 7.8 eval</h2>
          <p className="evalhud-lede">
            Dual viewport of a scripted cell. Both panes are RViz mp4s on Vercel
            CDN — not a live URDF, not a measured arm, not a lab.
          </p>
        </div>
        <p className="evalhud-lede dim">
          Live numbers are the ROS warm table and the cell-gym place eval. There
          is no marker RMSE.
        </p>
      </div>

      <div className="evalhud-dual">
        <div className="evalhud-pane">
          <div className="evalhud-pane-h">
            <span>Pick cycle · RViz</span>
            <span className="mono">141 KB</span>
          </div>
          <CellVideo
            src="/pick-cell.mp4"
            poster="/pick-cell.jpg"
            autoPlay
            preload="auto"
            caption="pick-cell.mp4 · JPEG replay · Vercel edge cache"
          />
        </div>
        <div className="evalhud-pane">
          <div className="evalhud-pane-h">
            <span>RViz demo</span>
            <span className="evalhud-warn">No measured cell</span>
          </div>
          <CellVideo
            src="/rviz-demo.mp4"
            poster="/pick-cell.jpg"
            preload="metadata"
            caption="rviz-demo.mp4 · same graph · 909 KB"
          />
        </div>
      </div>

      <div className="evalhud-bottom">
        <SimTracks />
        <RealSeries />
      </div>

      <footer className="evalhud-foot">
        <span>
          ROS <a href={ROS_URL}>{ROS_SHA}</a>
          {" · "}
          cell-gym <a href={GYM_URL}>{GYM_SHA}</a>
          {" · "}
          <a href={shareHref}>Share this HUD</a>
        </span>
        <span>JPEG replay · kinematic attach · no mocap · not a real robot</span>
      </footer>
    </section>
  );
}
