import Link from "next/link";
import { BridgeConsole } from "@/components/BridgeConsole";

const IN_GRAPH = [
  { id: "ROS 2 Jazzy", d: "ament_python graph, Ubuntu 24.04" },
  { id: "TF2", d: "base_link → target" },
  { id: "vision_msgs", d: "Detection2DArray, cup=41" },
  { id: "std_srvs", d: "/cell/abort Trigger" },
  { id: "YOLOv8n", d: "CPU, not fine-tuned, 28.9 ms" },
  { id: "PickPolicy", d: "FSM + IK, observe/act" },
  { id: "Gymnasium", d: "CellPick-v0, same contract" },
  { id: "MuJoCo", d: "kinematic attach, not contact" },
];

const NOT_IN_GRAPH = ["UART", "SPI", "I2C", "CAN", "WebRTC", "Isaac", "MoveIt"];

export default function Home() {
  return (
    <main>
      <p className="meta">Alimhan Nurekenov · perception / integration · Astana</p>
      <div className="hero">
        <div>
          <h1>
            JPEG in, <span className="mono">PoseStamped</span> in{" "}
            <span className="mono">base_link</span> at 31.5&nbsp;ms, then a policy
            that can abort.
          </h1>
          <p className="lead">
            Off-the-shelf YOLOv8n (class cup) → pinhole point → TF target →
            classical <span className="mono">PickPolicy</span> (workspace gate, table
            snap, IK + jitter, <span className="mono">/cell/abort</span>). Same
            observe/act boxes on a Gymnasium plant. PPO ran 400k CPU steps and
            placed 0/20. Classical 19/20. Not a commissioned cell.
          </p>
          <p>
            <Link className="btn" href="/work/ros2-perception-target/cell">
              Open the cell
            </Link>
            <Link className="btn ghost" href="/work/ros2-perception-target/eval">
              Eval HUD
            </Link>
            <a className="btn ghost" href="https://github.com/Ailmhan/ros2-perception-target">
              Clone ROS 2
            </a>
          </p>
        </div>
        <BridgeConsole />
      </div>

      <div className="metrics four">
        <div>
          <b>31.5 ms</b>
          <span>image → PoseStamped, n=10 warm</span>
        </div>
        <div>
          <b>7800 ms</b>
          <span>ROS pick cycle, 10/10 scripted</span>
        </div>
        <div>
          <b>19 / 20</b>
          <span>classical PickPolicy in MuJoCo</span>
        </div>
        <div>
          <b>0 / 20</b>
          <span>PPO place after 400k steps</span>
        </div>
      </div>

      <h2 className="spec-h">In the public graph</h2>
      <div className="spec-grid">
        {IN_GRAPH.map((s) => (
          <div key={s.id} className="spec">
            <b className="mono">{s.id}</b>
            <span>{s.d}</span>
          </div>
        ))}
      </div>
      <p className="meta spec-out">
        Not in this packet: {NOT_IN_GRAPH.join(" · ")}
      </p>

      <div className="bus" aria-hidden="true">
        <span>image_raw</span>
        <i />
        <span>detections</span>
        <i />
        <span>target TF</span>
        <i />
        <span>PickPolicy</span>
        <i />
        <span>joint_states</span>
      </div>

      <Link className="card" href="/work/ros2-perception-target">
        <img src="/pick-cell.jpg" alt="RViz pick cell: arm, PICK and PLACE markers, cup detection" />
        <div>
          <p className="meta">ROS 2 Jazzy · Ubuntu 24.04 · MIT</p>
          <h2>Vision-guided pick</h2>
          <p>
            Detector → pose in the robot frame → FSM + IK. Clone it, launch it,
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
          <p>
            Same pose / joints / gripper contract. Residual-on-IK. Not the ROS
            cell.
          </p>
          <span className="btn">Env</span>
        </div>
      </Link>
      <Link className="card" href="/work/ppo-pick">
        <img src="/ppo_curve.png" alt="PPO dense return curve on CellPick-v0" />
        <div>
          <p className="meta">SB3 PPO · CPU · Plotly traces</p>
          <h2>400k steps. Place 0/20.</h2>
          <p>Return −207 → +413. Classical baseline 19/20. Published miss.</p>
          <span className="btn">Curve</span>
        </div>
      </Link>
    </main>
  );
}
