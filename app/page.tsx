import Link from "next/link";

export default function Home() {
  return (
    <main>
      <p className="meta">Alimhan Nurekenov · perception &amp; integration</p>
      <h1>Software that turns a detection into a target a robot can use.</h1>
      <p className="lead">
        AI architect, eight years of production ML. Moving into on-site robotics
        software in Europe. The public proof is a ROS 2 Jazzy cell: cup in the
        camera, pose in <span className="mono">base_link</span>, then a classical
        pick policy. Not a trained robot policy. Not a commissioned cell.
      </p>
      <p>
        <Link className="btn" href="/work/ros2-perception-target">
          Open the case study
        </Link>
        <Link className="btn ghost" href="/work/ros2-perception-target/cell">
          Interactive cell
        </Link>
        <a className="btn ghost" href="https://github.com/Ailmhan/ros2-perception-target">
          Clone the repo
        </a>
      </p>
      <div className="metrics four">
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
        <div>
          <b>FSM + IK</b>
          <span>observe / act policy, abort, diagnostics</span>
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
            <span className="mono"> PickPolicy</span> with workspace gate, IK
            jitter, abort, and diagnostics. Numbers from the machine that built
            the repo, 10 Dec 2026.
          </p>
          <span className="btn">Read the case →</span>
        </div>
      </Link>
    </main>
  );
}
