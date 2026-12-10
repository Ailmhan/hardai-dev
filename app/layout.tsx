import type { Metadata } from "next";
import Link from "next/link";
import { Inter, JetBrains_Mono } from "next/font/google";
import { BrandMark } from "@/components/BrandMark";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const site = "https://hardai.dev";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: "HardAI — Alimhan Nurekenov",
    template: "%s — HardAI",
  },
  description:
    "ROS 2 Jazzy perception to a PoseStamped in base_link (31.5 ms), 7-DOF human-like arm, mink IK on a Panda and a Shadow Hand, PPO that did not place. On-site EU; sponsorship required.",
  openGraph: {
    title: "HardAI — Alimhan Nurekenov",
    description:
      "Public ROS 2 pick cell, 7-DOF human-like arm, mink Panda vs table, PPO that did not place.",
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
    "https://github.com/Ailmhan/anthro-arm",
    "https://github.com/Ailmhan/panda-mink",
    "https://github.com/Ailmhan/shadow-curl",
    "https://www.linkedin.com/in/alimhan-nurekenov-568a111ba/",
  ],
};

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/work/ros2-perception-target/cell", label: "Cell" },
  { href: "/work/ros2-perception-target/eval", label: "Eval" },
  { href: "/method", label: "Method" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="wrap">
          <header className="top">
            <Link className="brand" href="/">
              <BrandMark />
              <span>HardAI</span>
            </Link>
            <nav>
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </header>
          {children}
          <footer>
            <nav>
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
              <Link href="/legal">Legal</Link>
              <a href="https://github.com/Ailmhan/ros2-perception-target">ROS 2</a>
              <a href="https://github.com/Ailmhan/cell-gym">cell-gym</a>
              <a href="https://github.com/Ailmhan/anthro-arm">anthro-arm</a>
              <a href="https://github.com/Ailmhan/panda-mink">panda-mink</a>
            </nav>
            Astana area · on-site EU · sponsorship required ·{" "}
            <a href="mailto:alimhannurekenov@gmail.com">alimhannurekenov@gmail.com</a>
          </footer>
        </div>
      </body>
    </html>
  );
}
