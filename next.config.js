/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep CLAUDE.md hand-written: next dev would otherwise append its own agent rules.
  agentRules: false,
  // Static files only: no server runtime, so the output can be served from Swarm.
  output: "export",
  // Every page is written as <path>/index.html, so URLs ending in "/" (e.g.
  // /blog/2026/<slug>/) resolve on any static host, Swarm included.
  trailingSlash: true,
  // Short, fixed build ID: it appears in every _next/data/<id>/… path, and the Swarm
  // upload rejects paths over 100 characters (see scripts/check-out-paths.mjs).
  generateBuildId: async () => "b",
  // Fixed at build time so server-rendered HTML and the browser agree on "now"
  // (e.g. which events are still upcoming).
  env: {
    BUILD_TIME: new Date().toISOString(),
  },
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
