import Link from "next/link";

export default function Home() {
  return (
    <main>
      <p className="meta">Alimhan Nurekenov · perception &amp; integration</p>
      <h1>Software that turns a detection into a target a robot can use.</h1>
      <p className="lead">
        AI architect, eight years of production ML. Moving into on-site robotics
        software in Europe. Public proof is a stack, not one repo: ROS 2 Jazzy
        perception, a Gymnasium plant with the same observe / act contract, and
        one PPO run that learned a curve and did not place. Not a commissioned
        cell. Not a trained humanoid.
      </p>
      <p>
        <Link className="btn" href="/work/ros2-perception-target">
          ROS 2 case
        </Link>
        <Link className="btn ghost" href="/work/cell-gym">
          ML env
        </Link>
        <Link className="btn ghost" href="/work/ppo-pick">
          PPO numbers
        </Link>
        <Link className="btn ghost" href="/work/ros2-perception-target/eval">
          Eval HUD
        </Link>
      </p>
      <div className="metrics four">
        <div>
          <b>31.5 ms</b>
          <span>image → pose, mean of 10 warm trials</span>
        </div>
        <div>
          <b>7.8 s</b>
          <span>ROS pick cycle, 10/10 scripted</span>
        </div>
        <div>
          <b>19 / 20</b>
          <span>classical PickPolicy in MuJoCo</span>
        </div>
        <div>
          <b>0 / 20</b>
          <span>PPO place after 400k CPU steps</span>
        </div>
      </div>
      <p className="meta">For hiring teams</p>
      <div className="grid-2">
        <div className="panel">
          <h3>Who this packet is for</h3>
          <p>
            Perception / integration seats at companies that ship robots, or a
            software-heavy forward-deployed role. Germany or the Netherlands,
            on-site. Sponsorship required. I will relocate.
          </p>
        </div>
        <div className="panel">
          <h3>Who this is not for</h3>
          <p>
            Mechanical installation, cell commissioning, or a remote software
            job from Kazakhstan. Remote only covers a visa delay before I am on
            site. I have not commissioned an industrial cell.
          </p>
        </div>
      </div>
      <Link className="card" href="/work/ros2-perception-target">
        <img
          src="/pick-cell.jpg"
          alt="RViz pick cell: arm, PICK and PLACE markers, cup detection"
        />
        <div>
          <p className="meta">Case study · ROS 2 Jazzy · Ubuntu 24.04</p>
          <h2>Vision-guided pick on a table</h2>
          <p>
            Off-the-shelf YOLOv8n, one class (cup), TF target, classical
            <span className="mono"> PickPolicy</span>. Cloneable perception
            proof. Motion is scripted. Numbers from 10 Dec 2026.
          </p>
          <span className="btn">Read the case →</span>
        </div>
      </Link>
      <Link className="card" href="/work/cell-gym">
        <img
          src="/env_place.png"
          alt="MuJoCo tabletop cup-pick stand-in"
        />
        <div>
          <p className="meta">Case study · Gymnasium · MuJoCo</p>
          <h2>The plant a policy can train in</h2>
          <p>
            Same pose / joints / gripper contract. Residual-on-IK action.
            <span className="mono"> pip install</span> and{" "}
            <span className="mono">python train.py --dry-run</span>. Not the ROS
            cell.
          </p>
          <span className="btn">Open env →</span>
        </div>
      </Link>
      <Link className="card" href="/work/ppo-pick">
        <img src="/ppo_curve.png" alt="PPO dense return curve on CellPick-v0" />
        <div>
          <p className="meta">Case study · PPO · CPU</p>
          <h2>400k steps. Place success 0.</h2>
          <p>
            Return −207 → +413. Deterministic eval 0/20. Classical baseline
            19/20 on the same plant. Published failure, not a production policy.
          </p>
          <span className="btn">Open the curve →</span>
        </div>
      </Link>
    </main>
  );
}
