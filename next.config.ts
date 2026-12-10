import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    "three",
    "@react-three/fiber",
    "@react-three/drei",
    "plotly.js-dist-min",
    "react-plotly.js",
  ],
};

export default nextConfig;
