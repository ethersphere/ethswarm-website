/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep CLAUDE.md hand-written: next dev would otherwise append its own agent rules.
  agentRules: false,
  // Static files only: no server runtime, so the output can be served from Swarm.
  output: "export",
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
