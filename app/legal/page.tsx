import type { Metadata } from "next";

export const metadata: Metadata = { title: "Legal" };

export default function LegalPage() {
  return (
    <article>
      <p className="meta">Legal</p>
      <h1>Privacy and operator</h1>
      <p>
        This is a personal site for Alimhan Nurekenov. It is not a company
        shopfront. It exists so hiring teams can read a case study.
      </p>
      <h2>Operator</h2>
      <p>
        Alimhan Nurekenov
        <br />
        Astana area, Kazakhstan
        <br />
        <a href="mailto:alimhannurekenov@gmail.com">alimhannurekenov@gmail.com</a>
      </p>
      <h2>Data</h2>
      <p>
        The site is static. It does not run an account system, newsletter, or
        first-party analytics in this codebase. If you email me, I keep the
        message to reply about a role. Hosting is Vercel; their logs are subject
        to their privacy policy. Linked GitHub and LinkedIn pages are separate
        services.
      </p>
      <h2>Content</h2>
      <p>
        Case-study numbers come from the public repository
        ros2-perception-target, recorded 10 December 2026. Sample stills in that
        repo are Wikimedia Commons / COCO val; they are not re-licensed here.
        YOLOv8n weights are Ultralytics’. This site’s own copy is for the
        hiring packet only.
      </p>
      <h2>No cookies of our own</h2>
      <p>
        This application does not set a tracking cookie. A CDN or host may set
        technically necessary cookies; that is their processing, not a
        marketing pixel from me.
      </p>
    </article>
  );
}
