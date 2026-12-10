import Link from "next/link";
import { HomeStage } from "@/components/HomeStage";
import { WORK } from "@/lib/work";

export default function Home() {
  return (
    <main>
      <p className="meta">Alimhan Nurekenov · perception / integration · Astana</p>
      <h1>Public cell loop. Recorded RViz. Libraries you can pip install.</h1>
      <p className="lead">
        Detector → pose in <span className="mono">base_link</span> → classical
        pick. A Gymnasium plant with the same observe/act boxes. One PPO run that
        learned a curve and did not place. Four sister Python packages for IK,
        hold, plane snap, and the FSM. Measured 10 Dec 2026. Not a commissioned
        arm.
      </p>
      <p>
        <Link className="btn" href="/work">
          All work
        </Link>
        <Link className="btn ghost" href="/work/ros2-perception-target/cell">
          Cell videos
        </Link>
        <a className="btn ghost" href="https://github.com/Ailmhan/ros2-perception-target">
          ROS 2 repo
        </a>
      </p>

      <HomeStage />

      <div className="metrics four">
        <div>
          <b>31.5 ms</b>
          <span>image → PoseStamped · n=10 warm · 10 Dec 2026</span>
        </div>
        <div>
          <b>7800 ms</b>
          <span>ROS pick cycle · 10/10 scripted interpolation</span>
        </div>
        <div>
          <b>19 / 20</b>
          <span>classical PickPolicy on the MuJoCo plant</span>
        </div>
        <div>
          <b>0 / 20</b>
          <span>PPO place after 400k CPU steps</span>
        </div>
      </div>

      {WORK.map((item) => (
        <Link className="card" href={item.href} key={item.href}>
          <img src={item.img} alt={item.alt} />
          <div>
            <p className="meta">{item.kicker}</p>
            <h2>{item.title}</h2>
            <p>{item.blurb}</p>
            <span className="btn">Case</span>
          </div>
        </Link>
      ))}
    </main>
  );
}
