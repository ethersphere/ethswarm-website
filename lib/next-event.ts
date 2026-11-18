/*
 * The next event, for the line under the nav and the slot in the bottom strip. The list comes
 * from next.config.js (the events still to come when the site was built, a few fields each);
 * which one is next is worked out as on /events/: as it stood at build time for the page as
 * served, then by the visitor's clock, checked every minute. Once the last listed event has
 * ended there is none, and nothing is shown.
 */
import { useEffect, useState } from "react";
import { splitAt, timesOf } from "@/lib/event-times";
import type { SwarmEvent } from "@/lib/events";

export type NextEvent = Pick<SwarmEvent, "title" | "date" | "time" | "place" | "calendar">;

const listed: NextEvent[] = JSON.parse(process.env.UPCOMING_EVENTS ?? "[]");
const builtAt = new Date(process.env.BUILD_TIME ?? Date.now()).getTime();

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-11-26" → "26 Nov". */
export const shortDate = (d: string) => `${Number(d.slice(8, 10))} ${MONTHS[Number(d.slice(5, 7)) - 1]}`;

/** "Swarm Community Call — November 2026" → "Swarm Community Call" (the date is shown beside it). */
export const shortTitle = (t: string) => t.split(" — ")[0];

/**
 * How long until it starts: "in 8 days", "in 5 hours", "in 20 minutes"; "Live now" while it
 * runs. Only with the visitor's clock (null before it is known, and without JavaScript).
 */
function until(start: number, clock: number | null) {
  if (clock === null) return null;
  if (clock >= start) return "Live now";
  const minutes = Math.ceil((start - clock) / 60_000);
  const [n, unit] = minutes >= 2880 ? [Math.floor(minutes / 1440), "days"] : minutes >= 120 ? [Math.floor(minutes / 60), "hours"] : [minutes, minutes === 1 ? "minute" : "minutes"];
  return `in ${n} ${unit}`;
}

export function useNextEvent() {
  const [clock, setClock] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setClock(Date.now());
    const first = setTimeout(tick, 0);
    const every = setInterval(tick, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, []);
  const event: NextEvent | undefined = splitAt(listed, clock ?? builtAt).upcoming[0];
  if (!event) return null;
  const { start } = timesOf(event);
  return { event, id: `${event.date} ${event.title}`, until: until(start, clock), live: clock !== null && clock >= start };
}
