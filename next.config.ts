import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    root: projectRoot,
  },
  images: {
    // The site uses CSS and inline SVG art only. No remote image optimisation is needed.
    unoptimized: true,
  },
};

export default nextConfig;
