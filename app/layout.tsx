import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alimhan Nurekenov — HardAI",
  description:
    "Robotics software, perception and integration. Public ROS 2 case study. Relocating to the EU, needs sponsorship.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="wrap">
          <header className="top">
            <Link className="brand" href="/">
              HardAI
            </Link>
            <nav>
              <Link href="/work/ros2-perception-target">Case</Link>
              <Link href="/about">About</Link>
              <a href="https://github.com/Ailmhan/ros2-perception-target">GitHub</a>
            </nav>
          </header>
          {children}
          <footer>
            Astana area · will relocate on-site · sponsorship required ·{" "}
            <a href="mailto:alimhannurekenov@gmail.com">alimhannurekenov@gmail.com</a>
          </footer>
        </div>
      </body>
    </html>
  );
}
