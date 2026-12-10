import type { NextConfig } from "next";

const immutable = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
  { key: "CDN-Cache-Control", value: "public, max-age=31536000, immutable" },
  { key: "Vercel-CDN-Cache-Control", value: "public, max-age=31536000, immutable" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["plotly.js-dist-min", "react-plotly.js"],
  async redirects() {
    return [
      { source: "/work/pick-policy", destination: "/work/anthro-arm", permanent: true },
      { source: "/work/tool-down-ik", destination: "/work/anthro-arm", permanent: true },
      { source: "/work/det-hold", destination: "/work", permanent: true },
      { source: "/work/plane-snap", destination: "/work", permanent: true },
      { source: "/work/cassie-pd", destination: "/work", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*.mp4", headers: immutable },
      { source: "/:path*.jpg", headers: immutable },
      { source: "/:path*.png", headers: immutable },
      { source: "/:path*.webp", headers: immutable },
    ];
  },
};

export default nextConfig;
