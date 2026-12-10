import Link from "next/link";
import { HomeStage } from "@/components/HomeStage";

export default function Home() {
  return (
    <main>
      <p className="meta">Alimhan Nurekenov · perception / integration · Astana</p>
      <h1>Three public artifacts. One scripted cell you can orbit.</h1>
      <p className="lead">
        Detector → pose in <span className="mono">base_link</span> → classical
        pick. A Gymnasium plant with the same observe/act boxes. One PPO run that
        learned a curve and did not place. Measured 10 Dec 2026. Not a
        commissioned arm. Not a product demo of sensors we do not have.
      </p>
      <p>
        <Link className="btn" href="/work">
          All work
        </Link>
        <Link className="btn ghost" href="/work/ros2-perception-target/cell">
          Full cell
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

      <Link className="card" href="/work/ros2-perception-target">
        <img src="/pick-cell.jpg" alt="RViz pick cell: arm, PICK and PLACE markers" />
        <div>
          <p className="meta">ROS 2 Jazzy · Ubuntu 24.04</p>
          <h2>Vision-guided pick cell</h2>
          <p>
            Off-the-shelf detector, class cup, TF target, FSM + IK. Clone, launch,
            echo <span className="mono">/perception/target</span>.
          </p>
          <span className="btn">Case</span>
        </div>
      </Link>
      <Link className="card" href="/work/cell-gym">
        <img src="/env_place.png" alt="MuJoCo tabletop cup-pick stand-in" />
        <div>
          <p className="meta">Gymnasium · MuJoCo</p>
          <h2>Plant a policy can train in</h2>
          <p>Same pose / joints / gripper contract. Residual-on-IK. Not the ROS cell.</p>
          <span className="btn">Env</span>
        </div>
      </Link>
      <Link className="card" href="/work/ppo-pick">
        <img src="/ppo_curve.png" alt="PPO dense return curve on CellPick-v0" />
        <div>
          <p className="meta">PPO · CPU · published miss</p>
          <h2>400k steps. Place 0/20.</h2>
          <p>Return −207 → +413. Classical 19/20 on the same plant.</p>
          <span className="btn">Curve</span>
        </div>
      </Link>
    </main>
  );
}
