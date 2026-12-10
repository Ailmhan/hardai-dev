import Link from "next/link";
import { HomeStage } from "@/components/HomeStage";
import { WORK } from "@/lib/work";

export default function Home() {
  return (
    <main>
      <p className="meta">Alimhan Nurekenov · perception / integration · Astana</p>
      <h1>A pick cell. A human-like arm. A Shadow Hand. A Cassie fall.</h1>
      <p className="lead">
        The ROS cell stays the original perception loop. The other public repos
        are different machines: a 7-DOF anthropomorphic arm, a Menagerie Shadow
        Hand curl, a Cassie PD-versus-drop. PPO on the cup plant still did not
        place. Not a commissioned robot.
      </p>
      <p>
        <Link className="btn" href="/work">
          All work
        </Link>
        <Link className="btn ghost" href="/work/anthro-arm">
          Human-like arm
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
          <b>0.18 mm</b>
          <span>anthro-arm median IK error · 40/40</span>
        </div>
        <div>
          <b>20 act.</b>
          <span>Shadow Hand E3M5 curl · Menagerie</span>
        </div>
        <div>
          <b>0.20 vs 0.83 m</b>
          <span>Cassie pelvis drop at 0.5 s · PD vs free</span>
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
