import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

/** "20261029T160000Z" → milliseconds since 1970. */
const toMs = (t: string) => Date.UTC(+t.slice(0, 4), +t.slice(4, 6) - 1, +t.slice(6, 8), +t.slice(9, 11), +t.slice(11, 13), +t.slice(13, 15));

/*
 * "Starts in DD Days HH Hours MM Minutes", as on streamoverswarm and scc.swarm.bzz.link,
 * counted in the browser from the event's own start time (nothing is fetched). "Live now"
 * while it runs; nothing once it has ended, or without JavaScript (the date and time are
 * printed on the card anyway).
 */
export function Countdown({ start, end }: { start: string; end: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const every = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, []);
  if (now === null) return null;
  const from = toMs(start);
  const to = toMs(end);
  if (now >= to) return null;
  if (now >= from)
    return (
      <p className="type-label inline-flex items-center gap-2 text-paper-text-primary">
        <span aria-hidden="true" className="size-2 rounded-full bg-accent-default" />
        Live now
      </p>
    );
  const minutes = Math.floor((from - now) / 60_000);
  const parts: [number, string][] = [
    [Math.floor(minutes / 1440), "Days"],
    [Math.floor((minutes % 1440) / 60), "Hours"],
    [minutes % 60, "Minutes"],
  ];
  return (
    <div aria-label={`Starts in ${parts.map(([n, l]) => `${n} ${l.toLowerCase()}`).join(", ")}`}>
      <p className="type-label text-paper-text-muted">Starts in</p>
      <div aria-hidden="true" className="mt-2 flex gap-5">
        {parts.map(([n, label]) => (
          <div key={label} className="flex flex-col">
            <span className="type-h2 text-paper-text-primary tabular-nums">{pad(n)}</span>
            <span className="type-label text-paper-text-muted">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
