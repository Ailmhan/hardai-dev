import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const site = "https://hardai.dev";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: "Alimhan Nurekenov — HardAI",
    template: "%s — HardAI",
  },
  description:
    "Perception and integration for robots that ship. Public ROS 2 cell, Gymnasium plant, honest PPO curve. Relocating on-site to the EU; sponsorship required.",
  openGraph: {
    title: "Alimhan Nurekenov — HardAI",
    description:
      "Public ROS 2 pick cell, Gymnasium cup-pick env, PPO curve that did not place.",
    url: site,
    siteName: "HardAI",
    type: "website",
    images: [{ url: "/pick-cell.jpg", width: 1280, height: 720, alt: "RViz pick cell" }],
  },
  twitter: { card: "summary_large_image", images: ["/pick-cell.jpg"] },
  robots: { index: true, follow: true },
  alternates: { canonical: site },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Alimhan Nurekenov",
  url: site,
  email: "mailto:alimhannurekenov@gmail.com",
  jobTitle: "Robotics software — perception and integration",
  address: { "@type": "PostalAddress", addressLocality: "Astana", addressCountry: "KZ" },
  sameAs: [
    "https://github.com/Ailmhan",
    "https://github.com/Ailmhan/ros2-perception-target",
    "https://github.com/Ailmhan/cell-gym",
    "https://www.linkedin.com/in/alimhan-nurekenov-568a111ba/",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="wrap">
          <header className="top">
            <Link className="brand" href="/">
              HardAI
            </Link>
            <nav>
              <Link href="/work">Work</Link>
              <Link href="/work/ros2-perception-target">Case</Link>
              <Link href="/work/ros2-perception-target/cell">Cell</Link>
              <Link href="/work/ros2-perception-target/eval">Eval</Link>
              <Link href="/method">Method</Link>
              <Link href="/method/policy">Policy</Link>
              <Link href="/method/research">Notes</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </header>
          {children}
          <footer>
            <nav>
              <Link href="/work">Work</Link>
              <Link href="/method">Method</Link>
              <Link href="/method/research">Notes</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/legal">Legal</Link>
              <a href="https://github.com/Ailmhan/ros2-perception-target">ROS 2</a>
              <a href="https://github.com/Ailmhan/cell-gym">cell-gym</a>
            </nav>
            Astana area · will relocate on-site · sponsorship required ·{" "}
            <a href="mailto:alimhannurekenov@gmail.com">alimhannurekenov@gmail.com</a>
          </footer>
        </div>
      </body>
    </html>
  );
}
