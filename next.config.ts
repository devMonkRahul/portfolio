import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "export",
  images: {
    // Required for `output: "export"` — the default image optimizer needs a server.
    unoptimized: true,
  },
  // Emit folder-style routes (/projects/index.html) for broad static-host support.
  trailingSlash: true,
};

export default nextConfig;
