import type { NextConfig } from "next";

// A static site: every page is built to plain HTML in `out/`.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // dev only: lets the site open on 127.0.0.1 (localhost can hit HTTP 431 from big cookies set by other local apps)
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
