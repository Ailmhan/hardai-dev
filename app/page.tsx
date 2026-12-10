import Link from "next/link";

export default function Home() {
  return (
    <main>
      <p className="meta">Alimhan Nurekenov · perception &amp; integration</p>
      <h1>Software that turns a detection into a target a robot can use.</h1>
      <p className="lead">
        AI architect, eight years of production ML. Moving into on-site robotics
        software in Europe. Public proof is a ROS 2 Jazzy cell: cup in the camera,
        pose in <span className="mono">base_link</span>, then a classical pick
        policy. Not a trained robot policy. Not a commissioned cell.
      </p>
      <div className="metrics">
        <div>
          <b>31.5 ms</b>
          <span>image → pose, mean of 10 warm trials</span>
        </div>
        <div>
          <b>7.8 s</b>
          <span>pick cycle, 10/10 scripted home-to-home</span>
        </div>
        <div>
          <b>1.00 / 0.87</b>
          <span>precision / recall on 30 held-out stills</span>
        </div>
      </div>
      <Link className="card" href="/work/ros2-perception-target">
        <img src="/pick-cell.jpg" alt="RViz pick cell: arm, PICK and PLACE markers, cup detection" />
        <div>
          <p className="meta">Case study · ROS 2 Jazzy</p>
          <h2>Vision-guided pick on a table</h2>
          <p>
            Off-the-shelf YOLOv8n, one class (cup), TF target, FSM + IK pick
            policy with abort and diagnostics. Ubuntu 24.04. Numbers from the
            machine that built the repo, 10 Dec 2026.
          </p>
          <span className="btn">Read the case →</span>
        </div>
      </Link>
    </main>
  );
}
