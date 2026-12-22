import path from "node:path";
import { fileURLToPath } from "node:url";

import type { NextConfig } from "next";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

// Bannaa UI lives in its own repository (moeghashim/bannaa-ui) and is served
// here at /ui. Its built files are addressed under /bannaa-ui/.
const bannaaUi = "https://moeghashim.github.io/bannaa-ui";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot
  },
  async rewrites() {
    return [
      { source: "/ui", destination: `${bannaaUi}/` },
      { source: "/ui/:path*", destination: `${bannaaUi}/:path*` },
      { source: "/bannaa-ui/:path*", destination: `${bannaaUi}/:path*` }
    ];
  }
};

export default nextConfig;
