/*
 * Events (content/events.json), checked at build time: a bad entry fails the build.
 * Community calls from scc.swarm.bzz.link, workshops from workshops.swarm.bzz.link.
 * Which are next, upcoming or past is worked out from their start and end times
 * (lib/event-times.ts): at build time for the page as served, then again in the browser.
 */
import raw from "@/content/events.json";
import streamsRaw from "@/content/streams.json";
import type { CalendarEvent } from "@/lib/calendar";

/** The filters on /events/ (as the blog's categories): one page per kind, /events/<slug>/. */
export const EVENT_KINDS = [
  { kind: "Community call", name: "Community calls", slug: "community-calls" },
  { kind: "Workshop", name: "Workshops", slug: "workshops" },
  { kind: "Stream", name: "Streams", slug: "streams" },
] as const;

export type EventLink = { label: string; href: string };
export type SwarmEvent = {
  kind: "Community call" | "Workshop" | "Stream";
  host: string;
  date: string; // YYYY-MM-DD
  time: string;
  place: string;
  title: string;
  subtitle?: string;
  level?: string;
  intro?: string;
  /** Agenda or topics; "<strong>…</strong>" marks the lead words. */
  items: string[];
  image: string;
  links: EventLink[];
  /** For "Add to Calendar" (upcoming events): start and end in UTC, as "20261029T160000Z". */
  calendar?: CalendarEvent;
};

const KINDS = new Set(["Community call", "Workshop"]);
const isText = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";

function check(entries: unknown[]): SwarmEvent[] {
  return entries.map((e, i) => {
    const ev = e as Partial<SwarmEvent>;
    const at = `content/events.json event ${i}`;
    if (!KINDS.has(ev.kind as string)) throw new Error(`${at}: kind must be "Community call" or "Workshop"`);
    if (!isText(ev.date) || !/^\d{4}-\d{2}-\d{2}$/.test(ev.date)) throw new Error(`${at}: date must be YYYY-MM-DD`);
    for (const key of ["host", "time", "place", "title", "image"] as const) if (!isText(ev[key])) throw new Error(`${at}: missing ${key}`);
    if (!ev.image!.startsWith("/images/events/")) throw new Error(`${at}: image must be in /images/events/`);
    if (!Array.isArray(ev.items)) throw new Error(`${at}: items must be a list`);
    if (!Array.isArray(ev.links) || ev.links.some((l) => !isText(l?.label) || !/^https:\/\//.test(l?.href ?? ""))) throw new Error(`${at}: links need a label and an https address`);
    if (ev.calendar) {
      const c = ev.calendar;
      if (![c.start, c.end].every((t) => /^\d{8}T\d{6}Z$/.test(t ?? ""))) throw new Error(`${at}: calendar start/end must be like 20261029T160000Z`);
      for (const key of ["title", "description", "location"] as const) if (!isText(c[key])) throw new Error(`${at}: calendar needs ${key}`);
    }
    return ev as SwarmEvent;
  });
}

/*
 * Streams from streamoverswarm (content/streams.json, copied from its Swarm feed by
 * scripts/fetch-streams.mjs). A call or event of ours that is also in the feed gets that stream's own
 * "Watch on Swarm" link; every other stream is listed as an event of its own.
 */
type Stream = { title: string; description: string; state: string; start: string; watch: string; image: string };

/** "2026-10-04T11:00:00.000Z" → its date and "13:00 CEST" in Central European time. */
function berlin(iso: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZoneName: "short" })
      .formatToParts(new Date(iso))
      .map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute} ${parts.timeZoneName}` };
}

function withStreams(listed: SwarmEvent[], streams: Stream[]): SwarmEvent[] {
  const out = listed.map((e) => ({ ...e, links: [...e.links] }));
  for (const s of streams) {
    const { date, time } = berlin(s.start);
    // Ours when it is a community call, or carries the event's own title ("Swarm Solstice Event 2026").
    const call = out.find((e) => e.kind === "Community call" && e.date === date && (/community call/i.test(s.title) || s.title.toLowerCase().startsWith(e.title.toLowerCase())));
    if (call) {
      const own = call.links.find((l) => l.label === "Watch on Swarm");
      if (own) own.href = s.watch;
      else call.links.unshift({ label: "Watch on Swarm", href: s.watch });
      continue;
    }
    const paragraphs = s.description.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    out.push({
      kind: "Stream",
      host: "Streamed on Swarm",
      date,
      time,
      place: "Online",
      title: s.title,
      intro: paragraphs[0],
      items: [],
      image: s.image,
      links: [{ label: "Watch on Swarm", href: s.watch }],
    });
  }
  return out;
}

const events = withStreams(check((raw as { events: unknown[] }).events), (streamsRaw as { streams: Stream[] }).streams).sort((a, b) => b.date.localeCompare(a.date));

/** Every event, newest first. Which are upcoming or past is worked out in lib/event-times.ts. */
export const allEvents = () => events;
