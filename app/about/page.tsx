import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — HardAI",
};

export default function AboutPage() {
  return (
    <article>
      <p className="meta">About</p>
      <h1>Alimhan Nurekenov</h1>
      <p>
        Astana area, Kazakhstan. Targeting an on-site Robotics Software Engineer
        seat on perception and integration in Germany or the Netherlands, or a
        software-heavy Forward Deployed seat at a company that ships robots.
      </p>
      <h2>Work that is on the CV</h2>
      <p>
        AI architect at Bilim Group (since January 2026): production RAG,
        evaluation, confidence-based handoff to a human, Kazakh- and
        Russian-language support. Co-founder of CAI Concierge AI (UAE). NestJS
        and payments work at Versently that a public recommendation names.
      </p>
      <p>
        Robotics in public:{" "}
        <a href="https://github.com/Ailmhan/ros2-perception-target">
          ros2-perception-target
        </a>
        . Textbook kinematics. One ESP32 talking display, not a robot. No
        trained robot policy. No industrial cell commissioning.
      </p>
      <p>
        <a href="https://www.linkedin.com/in/alimhan-nurekenov-568a111ba/">LinkedIn</a>
        {" · "}
        <a href="mailto:alimhannurekenov@gmail.com">Email</a>
        {" · "}
        <a href="https://github.com/Ailmhan">GitHub</a>
      </p>
    </article>
  );
}
