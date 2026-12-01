import type { NextConfig } from "next";

// A static site: every page is built to plain HTML in `out/`.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
