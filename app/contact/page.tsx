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
          </p>
        </div>
      </div>
      <h2>What to attach</h2>
      <ul>
        <li>This site’s case URL: /work/ros2-perception-target</li>
        <li>Interactive cell: /work/ros2-perception-target/cell</li>
        <li>Policy note: /method/policy</li>
        <li>The public repo, not a zip of private code</li>
        <li>The measured tables, not a claim of a commissioned cell</li>
      </ul>
      <p>
        Location: Astana area, Kazakhstan. Target: on-site in Germany or the
        Netherlands. Sponsorship required.
      </p>
    </article>
  );
}
