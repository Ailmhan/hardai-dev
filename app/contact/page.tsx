import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <article>
      <p className="meta">Contact</p>
      <h1>Send the case, not a cold pitch.</h1>
      <p className="lead">
        For a hiring manager or CEO: the case study is the packet. This page is
        how to reach me after you have opened it.
      </p>
      <div className="grid-2">
        <div className="panel">
          <h3>Email</h3>
          <p>
            <a href="mailto:alimhannurekenov@gmail.com">alimhannurekenov@gmail.com</a>
          </p>
          <p className="meta">Preferred for applications</p>
        </div>
        <div className="panel">
          <h3>Profiles</h3>
          <p>
            <a href="https://www.linkedin.com/in/alimhan-nurekenov-568a111ba/">LinkedIn</a>
            <br />
            <a href="https://github.com/Ailmhan">GitHub</a>
            <br />
            <a href="https://github.com/Ailmhan/ros2-perception-target">
              ros2-perception-target
            </a>
            <br />
            <a href="https://github.com/Ailmhan/cell-gym">cell-gym</a>
          </p>
        </div>
      </div>
      <h2>What to attach</h2>
      <ul>
        <li>ROS case: /work/ros2-perception-target</li>
        <li>Gymnasium env: /work/cell-gym</li>
        <li>PPO numbers: /work/ppo-pick (0/20 place; classical 19/20)</li>
        <li>Research notes: /method/research</li>
        <li>The public repos, not a zip of private code</li>
      </ul>
      <p>
        Location: Astana area, Kazakhstan. Target: on-site in Germany or the
        Netherlands. Sponsorship required.
      </p>
    </article>
  );
}
