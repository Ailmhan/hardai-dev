import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://hardai.dev";
  return [
    "",
    "/work",
    "/work/ros2-perception-target",
    "/work/ros2-perception-target/cell",
    "/work/cell-gym",
    "/work/ppo-pick",
    "/method",
    "/method/policy",
    "/method/research",
    "/about",
    "/contact",
    "/legal",
  ].map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: new Date("2026-12-10"),
    }),
  );
}
