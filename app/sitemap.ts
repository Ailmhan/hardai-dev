import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://hardai.dev";
  return [
    "",
    "/work",
    "/work/ros2-perception-target",
    "/work/ros2-perception-target/cell",
    "/work/ros2-perception-target/eval",
    "/work/cell-gym",
    "/work/cell-gym/eval",
    "/work/ppo-pick",
    "/work/pick-policy",
    "/work/tool-down-ik",
    "/work/det-hold",
    "/work/plane-snap",
    "/method",
    "/method/policy",
    "/method/research",
    "/about",
    "/contact",
    "/legal",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date("2026-12-10"),
  }));
}
