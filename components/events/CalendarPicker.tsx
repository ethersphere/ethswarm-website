import { useEffect, useRef } from "react";
import { calendarLinks, type CalendarEvent } from "@/lib/calendar";
import { cn } from "@/utils/cn";

declare global {
  interface Window {
    _paq?: unknown[][];
  }
}

/*
 * "Add to Calendar ▾" as on scc.swarm.bzz.link: a menu of Google Calendar, Outlook.com,
 * Office 365, Yahoo and an .ics download. A <details> menu, so it opens without JavaScript;
 * with it, a click outside closes it and each choice is counted in Matomo (live site only),
 * under the same event names the community-calls site uses.
 */
/** `wide`: the full width of its column, as the buttons in a narrow card. */
export function CalendarPicker({ event, wide }: { event: CalendarEvent; wide?: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false;
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  return (
    <details ref={ref} className={cn("group relative", wide ? "block w-full" : "inline-block")}>
      <summary className={cn("type-action inline-flex h-9 cursor-pointer list-none items-center gap-2 border border-paper-line-strong px-4 text-paper-text-primary transition-colors hover:bg-paper-surface-hover focus-visible:outline-2 focus-visible:outline-paper-text-primary [&::-webkit-details-marker]:hidden", wide && "w-full justify-center")}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 shrink-0">
          <path fill="currentColor" d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z" />
        </svg>
        Add to Calendar
        <span aria-hidden="true" className="text-paper-text-muted transition-transform group-open:rotate-180">
          ▾
        </span>
      </summary>
      <ul className="absolute left-0 z-10 mt-1 min-w-[14rem] border border-paper-line-strong bg-paper-bg py-1 shadow-sm">
        {calendarLinks(event).map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              {...("download" in l ? { download: l.download } : { target: "_blank", rel: "noopener noreferrer" })}
              onClick={() => window._paq?.push(["trackEvent", "Calendar", "Add to Calendar", l.label])}
              className="type-body-small block px-4 py-2 text-paper-text-secondary hover:bg-paper-surface hover:text-paper-text-primary"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
