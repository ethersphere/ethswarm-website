/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static files only: no server runtime, so the output can be served from Swarm.
  output: "export",
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
