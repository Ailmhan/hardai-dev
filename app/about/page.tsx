import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <article>
      <p className="meta">About</p>
      <h1>Alimhan Nurekenov</h1>
      <p className="lead">
        Astana area, Kazakhstan. Targeting an on-site Robotics Software Engineer
        seat on perception and integration in Germany or the Netherlands, or a
        software-heavy Forward Deployed seat at a company that ships robots.
      </p>
      <p>
        English, Russian, Kazakh. Sponsorship required. I will relocate. Remote
        from Kazakhstan only covers a visa delay before I am on site.
      </p>

      <h2>Work that is on the CV</h2>
      <h3>Bilim Group — AI Architect · January 2026–present</h3>
      <p>
        Sole technical owner of AI features. Production RAG (OpenAI embeddings,
        Qdrant, BM25, query rewriting, language and intent detection, relevance
        judging). Kazakh- and Russian-language support with confidence-based
        handoff to a human. Curriculum, homework, and assessment generators for
        schools. The group’s Online Mektep and BK products have a combined
        audience of 5 million users.
      </p>
      <h3>CAI Concierge AI, UAE — Co-founder</h3>
      <p>
        Named in public coverage as founder and co-founder (investment round led
        by Enlightened Minds and VC SILA, 2024). Product: AI assistant for
        entrepreneurs and managers, including CRM integration without sharing
        client data. Those articles do not attribute latency or revenue figures
        to me.
      </p>
      <h3>Versently, UAE</h3>
      <p>
        NestJS backend, codebase structure, and payment integrations for the
        Versently mobile app, named in a public LinkedIn recommendation. I did
        not found the company.
      </p>

      <h2>Robotics in public</h2>
      <p>
        <a href="https://github.com/Ailmhan/ros2-perception-target">
          ros2-perception-target
        </a>
        : detector → pose in the robot frame → classical pick policy.{" "}
        <a href="https://github.com/Ailmhan/cell-gym">cell-gym</a>: Gymnasium /
        MuJoCo plant, same observe / act contract. PPO, 400k CPU steps, place
        0/20; classical 19/20 on that plant. Separate from the cell:{" "}
        <a href="https://github.com/Ailmhan/anthro-arm">anthro-arm</a> (7-DOF
        human-like kinematics),{" "}
        <a href="https://github.com/Ailmhan/panda-mink">panda-mink</a> (mink
        collision IK on a Menagerie Panda),{" "}
        <a href="https://github.com/Ailmhan/shadow-curl">shadow-curl</a> (Shadow
        Hand fingertip IK). One ESP32 talking display, not a robot. No
        industrial cell commissioning.
      </p>

      <h2>Eight years</h2>
      <p>
        Production ML and product software, not eight years of shipping cells.
        The public robotics artifacts are the repositories linked above. They are
        new. Do not treat them as a multi-year cell log.
      </p>
    </article>
  );
}
