import Link from "next/link";
import { HomeStage } from "@/components/HomeStage";
import { WORK } from "@/lib/work";

export default function Home() {
  return (
    <main>
      <p className="meta">Alimhan Nurekenov · perception / integration · Astana</p>
      <h1>A detection has to become a pose in the robot frame.</h1>
      <p className="lead">
        ROS 2 Jazzy pick cell, timed on this machine. Separate public work: a
        7-DOF human-like arm, mink IK on a Menagerie Panda that stays off a
        table, fingertip IK on a Shadow Hand. PPO on the cup plant still did not
        place. Not a commissioned robot.
      </p>
      <p>
        <Link className="btn" href="/work">
          All work
        </Link>
        <Link className="btn ghost" href="/work/ros2-perception-target">
          ROS 2 cell
        </Link>
        <Link className="btn ghost" href="/work/anthro-arm">
          Human-like arm
        </Link>
      </p>

      <HomeStage />

      <div className="metrics four">
        <div>
          <b>31.5 ms</b>
          <span>image → PoseStamped · n=10 warm · 10 Dec 2026</span>
        </div>
        <div>
          <b>398 / 504</b>
          <span>anthro-arm front-of-chest position IK</span>
        </div>
        <div>
          <b>+27 vs −65 mm</b>
          <span>Panda–table clearance · mink collision on / off</span>
        </div>
        <div>
          <b>0 / 20</b>
          <span>PPO place · classical 19/20 on the same plant</span>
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
