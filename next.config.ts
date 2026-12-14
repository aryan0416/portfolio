import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Single static page: export plain HTML/CSS/JS to `out/` so any static host
  // (Netlify) can serve it with no server runtime.
  output: "export",
  // Static export has no image server; images are served as-is from /public.
  images: { unoptimized: true },
  // Keep the repo clean: don't generate extra tooling instruction files.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
