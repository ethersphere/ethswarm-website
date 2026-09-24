/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep CLAUDE.md hand-written: next dev would otherwise append its own agent rules.
  agentRules: false,
  // Static files only: no server runtime, so the output can be served from Swarm.
  output: "export",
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
