/*
 * The events still to come, for the "Next event" line under the nav and the slot in the bottom
 * strip (components/layout/EventLine.tsx, ProofOfLifeStrip.tsx): only what those show, so every
 * page doesn't carry the whole events file. A coarse cut here (from yesterday on); which one is
 * next is worked out in the browser (lib/next-event.ts). Streams that are not also a listed
 * call (content/streams.json) are not included.
 */
// eslint-disable-next-line @typescript-eslint/no-require-imports -- this file is CommonJS
const { events } = require("./content/events.json");
const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
const upcomingEvents = events
  .filter((e) => e.date >= yesterday)
  .map(({ title, date, time, place, calendar }) => ({ title, date, time, place, calendar }));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep CLAUDE.md hand-written: next dev would otherwise append its own agent rules.
  agentRules: false,
  experimental: {
    agentUpgrade: "security",
  },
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
    UPCOMING_EVENTS: JSON.stringify(upcomingEvents),
  },
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
