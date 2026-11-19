import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/Link";
import { CloseIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { calendarLinks, type CalendarEvent } from "@/lib/calendar";
import { shortDate, shortTitle, useNextEvent } from "@/lib/next-event";

/** The event a visitor closed the line for (kept in their browser). */
const CLOSED = "event-line-closed";

/*
 * "Next event", one mono line under the nav on every page (trial for review, Gasper 18 Nov;
 * not a frame of Andrea's). In the page flow, not in the sticky header: it scrolls away with
 * the top of the page, about when the bottom strip (with its own event slot) appears.
 *
 * Shown while an event is still to come (lib/next-event.ts); nothing otherwise. Not on the
 * Events pages, which feature the event themselves. A visitor can close it; it stays closed
 * for that event, in that browser, and comes back for the next one.
 *
 * It steps aside while a menu of the nav is open (the menus are drawn over the top of the page).
 * Below 1024 the nav is fixed with no bar, so the line starts under its 44px and scrolls away
 * under it; the nav's shade stays off while the line is at the top. Below 768 it is two short lines.
 */
export function EventLine() {
  const next = useNextEvent();
  // The route, not the address: under /bzz/<hash>/ the address differs between the built page and the browser.
  const { pathname } = useRouter();
  const [closed, setClosed] = useState<string | null>(null);
  useEffect(() => {
    const read = setTimeout(() => {
      try {
        setClosed(localStorage.getItem(CLOSED));
      } catch {
        // No storage (private window, blocked): the line simply shows.
      }
    }, 0);
    return () => clearTimeout(read);
  }, []);

  const shown = !!next && closed !== next.id && !pathname.startsWith("/events");

  // Below 1024 the line scrolls away under the fixed nav, whose shade would dim it at the top of
  // the page: the shade stays off there and comes in over the line's own height of scroll
  // (styles/globals.css, .nav-shade). Without JavaScript the shade simply stays off while the line shows.
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const line = ref.current;
    if (!line) return;
    const root = document.documentElement;
    const set = () => root.style.setProperty("--nav-shade", Math.min(1, window.scrollY / line.offsetHeight).toFixed(2));
    set();
    window.addEventListener("scroll", set, { passive: true });
    window.addEventListener("resize", set);
    return () => {
      window.removeEventListener("scroll", set);
      window.removeEventListener("resize", set);
      root.style.removeProperty("--nav-shade");
    };
  }, [shown]);

  if (!next || !shown) return null;
  const { event, id } = next;
  const close = () => {
    setClosed(id);
    try {
      localStorage.setItem(CLOSED, id);
    } catch {
      // Closed for this visit only.
    }
  };
  const when = `${shortDate(event.date)} · ${event.time}`;

  return (
    <aside
      ref={ref}
      data-event-line
      aria-label="Next event"
      className="relative z-20 border-b border-line-default bg-bg-surface max-lg:mt-11 max-lg:border-t [header:has(details[open])+&]:invisible"
    >
      <Container>
        <div className="type-caption flex items-center gap-4 md:h-[35px] md:gap-6 md:whitespace-nowrap">
          {/* Label, title, when: one row from 768, two short rows below it. */}
          <Link href="/events/#next" className="group flex min-w-0 flex-1 flex-col gap-1 py-2.5 md:flex-none md:shrink md:flex-row md:items-center md:gap-6 md:py-0">
            <span className="flex gap-3 md:contents">
              <span className="font-medium tracking-[0.03rem] text-green-name uppercase">{next.live ? "Live now" : "Next event"}</span>
              <span className="text-text-secondary md:order-last">
                {when}
                <span className="max-xl:hidden"> · {event.place}</span>
              </span>
            </span>
            <span className="truncate text-text-primary group-hover:underline group-hover:underline-offset-2">
              <span className="md:hidden">{shortTitle(event.title)}</span>
              <span className="max-md:hidden">{event.title}</span>
            </span>
          </Link>
          {next.until && !next.live && <span className="text-text-secondary max-lg:hidden">{next.until}</span>}

          <div className="ml-auto flex shrink-0 items-center gap-2 md:gap-6">
            {event.calendar && <AddToCalendar event={event.calendar} />}
            <Link href="/events/#next" className="type-action text-accent-default hover:text-accent-hover max-md:hidden">
              See the event <span aria-hidden="true">→</span>
            </Link>
            <Link href="/events/#next" aria-hidden="true" tabIndex={-1} className="type-body text-accent-default md:hidden">
              →
            </Link>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-mr-2.5 grid size-11 cursor-pointer place-items-center text-text-secondary outline-none hover:text-text-primary focus-visible:outline-1 focus-visible:-outline-offset-8 focus-visible:outline-solid focus-visible:outline-text-primary md:-mr-1.5 md:size-6 md:focus-visible:outline-offset-0"
            >
              <CloseIcon className="size-3.5" />
            </button>
          </div>
        </div>
      </Container>
    </aside>
  );
}

/*
 * "Add to calendar" in the line (from 1024): the same choices as the picker on /events/
 * (components/events/CalendarPicker.tsx), as a quiet menu in the dark tokens. A <details>, so it
 * opens without JavaScript; with it, a click outside closes it and each choice is counted in
 * Matomo (live site only) under the same names.
 */
function AddToCalendar({ event }: { event: CalendarEvent }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false;
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  return (
    <details ref={ref} className="group relative max-lg:hidden">
      <summary className="cursor-pointer list-none text-text-secondary outline-none group-open:text-text-primary hover:text-text-primary focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-text-primary [&::-webkit-details-marker]:hidden">
        Add to calendar
      </summary>
      <ul className="absolute top-full right-0 mt-2.5 min-w-52 border border-line-default bg-bg-surface py-1">
        {calendarLinks(event).map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              {...("download" in l ? { download: l.download } : { target: "_blank", rel: "noopener noreferrer" })}
              onClick={() => window._paq?.push(["trackEvent", "Calendar", "Add to Calendar", l.label])}
              className="block px-4 py-2 text-text-secondary hover:bg-bg-surface-hover hover:text-text-primary"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
