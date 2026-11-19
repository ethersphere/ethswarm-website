/*
 * When an event starts and ends, and which events are next, upcoming or past at a given
 * moment. Used at build time and again in the browser, so the page moves an event to Past
 * events as soon as it has ended and features the next one, as streamoverswarm does.
 */
import type { SwarmEvent } from "@/lib/events";

/** "20261029T160000Z" → milliseconds since 1970. */
export const utcMs = (t: string) => Date.UTC(+t.slice(0, 4), +t.slice(4, 6) - 1, +t.slice(6, 8), +t.slice(9, 11), +t.slice(11, 13), +t.slice(13, 15));

/** An event without calendar details lasts an hour from the time on its card. */
const HOUR = 3_600_000;

/**
 * An event stays "Live now" and featured this long after its end time, as calls often run
 * over (Gasper: 10 minutes). Only on the page: the calendar invites keep the real end.
 */
export const OVERRUN = 10 * 60_000;

/**
 * Start and end of an event: from its calendar details where it has them (the exact UTC
 * times), otherwise from its date and "HH:MM CET" (or CEST) plus an hour.
 */
export function timesOf(e: Pick<SwarmEvent, "date" | "time" | "calendar">): { start: number; end: number } {
  if (e.calendar) return { start: utcMs(e.calendar.start), end: utcMs(e.calendar.end) + OVERRUN };
  const m = e.time.match(/(\d{1,2}):(\d{2})\s*(CEST|CET)?/);
  const [y, mo, d] = e.date.split("-").map(Number);
  const offset = m?.[3] === "CEST" ? 2 : 1; // Central European (Summer) Time, hours ahead of UTC
  const start = Date.UTC(y, mo - 1, d, (m ? +m[1] : 12) - offset, m ? +m[2] : 0);
  return { start, end: start + HOUR + OVERRUN };
}

/** At `now`: the events still to end (soonest first) and the ended ones (newest first). */
export function splitAt<E extends Pick<SwarmEvent, "date" | "time" | "calendar">>(events: E[], now: number) {
  const timed = events.map((e) => ({ e, ...timesOf(e) }));
  return {
    upcoming: timed.filter((t) => t.end > now).sort((a, b) => a.start - b.start).map((t) => t.e),
    past: timed.filter((t) => t.end <= now).sort((a, b) => b.start - a.start).map((t) => t.e),
  };
}
