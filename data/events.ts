/* Events for the footer's "Swarm Connect" column. Past events drop out at build time. */

export type SiteEvent = {
  title: string;
  /** ISO date-time of the start. */
  start: string;
  href: string;
};

export const events: SiteEvent[] = [
  {
    title: "Community Call, online",
    start: "2026-10-29T17:00:00Z",
    href: "https://scc.swarm.bzz.link/",
  },
];

export function upcomingEvents(now = new Date(process.env.BUILD_TIME ?? Date.now()), limit = 2): SiteEvent[] {
  return events
    .filter((event) => new Date(event.start) >= now)
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, limit);
}
