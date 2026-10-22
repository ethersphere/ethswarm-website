/*
 * Events (content/events.json), checked at build time: a bad entry fails the build.
 * Community calls from scc.swarm.bzz.link, workshops from workshops.swarm.bzz.link.
 * Which are next, upcoming or past is worked out from their start and end times
 * (lib/event-times.ts): at build time for the page as served, then again in the browser.
 */
import raw from "@/content/events.json";
import type { CalendarEvent } from "@/lib/calendar";

export type EventLink = { label: string; href: string };
export type SwarmEvent = {
  kind: "Community call" | "Workshop";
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

const events = check((raw as { events: unknown[] }).events).sort((a, b) => b.date.localeCompare(a.date));

/** Every event, newest first. Which are upcoming or past is worked out in lib/event-times.ts. */
export const allEvents = () => events;
