import { useEffect, useId, useState } from "react";
import { Cta } from "@/components/Cta";
import { LiveFigure } from "@/components/LiveFigure";
import { Container } from "@/components/layout/Container";
import { OvalStops } from "@/components/sections/shade";
import { hero } from "@/data/run-a-node";
import type { LiveState } from "@/lib/live/fetch";
import { RECENT_ROWS, fetchRecentlyActive, type RecentNode } from "@/lib/live/recent";
import { rewardStats } from "@/lib/live/sources";
import { useLive } from "@/lib/live/useLive";

/* Both shades fall away the same way (7802:6829, 7802:6830). */
const SHADE: [number, number][] = [
  [0, 1],
  [0.442308, 0.85],
  [0.606635, 0.7],
  [0.676053, 0.65],
  [0.74547, 0.55],
  [0.814887, 0.45],
  [0.927885, 0.35],
  [0.963942, 0.25],
  [0.981971, 0.15],
  [1, 0],
];

/*
 * The dot field (the Grants field, mirrored to the data side: 7802:6827) with two tilted
 * shades over it, one behind the figures and one behind the data column. Field and shades
 * fill the hero the same way (cover / slice), so they stay together at any width.
 */
function HeroArt() {
  const id = useId();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-bg-page max-md:hidden">
      <div className="art-run-hero absolute inset-0 bg-cover bg-center bg-no-repeat" />
      <svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <radialGradient id={`${id}shade`}>
            <OvalStops stops={SHADE} />
          </radialGradient>
        </defs>
        <ellipse cx="741.66" cy="344.91" rx="208.28" ry="189.05" transform="rotate(-14.22 741.66 344.91)" fill={`url(#${id}shade)`} fillOpacity="0.8" />
        <ellipse cx="1052.17" cy="480.44" rx="336.07" ry="309.61" transform="rotate(-14.22 1052.17 480.44)" fill={`url(#${id}shade)`} fillOpacity="0.9" />
      </svg>
    </div>
  );
}

const bzz = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const bzzWhole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });

/** "11:22 today", "23:05 yesterday", or the date when older; in the reader's own time. */
function paidAt(time: Date) {
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(time).setHours(0, 0, 0, 0)) / 86_400_000);
  if (days === 0) return `${clock.format(time)} today`;
  if (days === 1) return `${clock.format(time)} yesterday`;
  return `${clock.format(time)}, ${day.format(time)}`;
}

function Figure({ label, children, note }: { label: string; children: React.ReactNode; note: string }) {
  return (
    // Below desktop width a figure keeps its number's width, so the second one moves under the first rather than off the screen.
    <div className="flex flex-1 flex-col gap-2 max-md:min-w-0 lg:min-w-0">
      <p className="type-label text-text-secondary max-md:text-text-muted md:whitespace-nowrap">{label}</p>
      <div>
        <p className="type-h2 whitespace-nowrap text-text-primary">{children}</p>
        <p className="type-caption text-text-secondary">{note}</p>
      </div>
    </div>
  );
}

/*
 * The network figures (7802:6842): storage rewards from swarmscan, fetched in the browser.
 * A dash while loading and with JavaScript off, a dash marked unavailable on failure.
 */
function NetworkFigures() {
  const stats = useLive(rewardStats);
  const ok = stats.status === "ok" ? stats.value : null;
  const unavailable = stats.status === "error" ? "unavailable" : " ";
  return (
    <div className="flex flex-wrap gap-8 max-md:flex-nowrap max-md:gap-6 lg:w-[550px] lg:flex-nowrap">
      <Figure label="Last paid to one node" note={ok ? paidAt(ok.lastTime) : unavailable}>
        <LiveFigure state={stats} format={(v) => `${bzz.format(v.lastAmount)} BZZ`} className="min-w-[7.25rem] max-md:min-w-0" />
      </Figure>
      <Figure label="Paid to node operators" note={ok ? "since launch" : unavailable}>
        <LiveFigure state={stats} format={(v) => `${bzzWhole.format(v.total)} BZZ`} className="min-w-[11.375rem] max-md:min-w-0" />
      </Figure>
    </div>
  );
}

/** "2 min ago", "just now", "1 h ago": how long before `now`. */
function ago(time: Date, now: number) {
  const minutes = Math.floor((now - time.getTime()) / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  return `${Math.floor(minutes / 60)} h ago`;
}

/*
 * "Recently connected" (7802:6853) as "Recently active" (Gasper, 22 Oct): the nodes that
 * last proved their storage, with their place and how long ago (lib/live/recent.ts). Three
 * rows, place and time in two columns as the figures above; the frame's fade over the
 * last rows says the roll keeps going. Dashes in the same rows while loading and with
 * JavaScript off; one dashed row marked unavailable on failure. The times count on.
 */
function RecentlyActive() {
  const [state, setState] = useState<LiveState<RecentNode[]>>({ status: "loading" });
  const [now, setNow] = useState(0);

  useEffect(() => {
    let active = true;
    fetchRecentlyActive().then((result) => {
      if (!active) return;
      setNow(Date.now());
      setState(result);
    });
    const tick = setInterval(() => setNow(Date.now()), 30_000);
    return () => {
      active = false;
      clearInterval(tick);
    };
  }, []);

  const rows: [string, string][] =
    state.status === "ok"
      ? state.value.map((node) => [node.place, ago(node.time, now)])
      : state.status === "error"
        ? [["—", "unavailable"]]
        : Array.from({ length: RECENT_ROWS }, () => ["—", "—"]);
  return (
    <div className="flex flex-col gap-6 lg:w-[550px]">
      <p className="type-label whitespace-nowrap text-text-secondary">Recently active</p>
      <div>
        {/* The frame's fade (page black, 0 → 85% → 100% from 40 to 88 down), as a mask on the
            rows themselves so the dot field behind stays whole. */}
        <ul
          className="flex min-h-[72px] flex-col gap-3 [mask-image:linear-gradient(to_bottom,black_40px,color-mix(in_srgb,black_15%,transparent)_70px,transparent_88px)]"
          aria-busy={state.status === "loading"}
        >
          {rows.map(([where, when], i) => (
            <li key={i} className="type-caption grid grid-cols-2 gap-8 text-text-muted">
              <span className="truncate">{where}</span>
              <span className="tabular-nums">{when}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/*
 * The Run a Node hero (Figma 7802:6826).
 *
 * At 390 (8090:10426, #52) banded like the other narrow heroes: the dot field across the top
 * (exported with its fade), the two network figures side by side over it, the copy 40 below it
 * and the actions stacked. Recently active is not in the narrow frame.
 * At 768 (RUN A NODE · 768 8119:11109; #66) the figures sit at 200 over the field, the copy at 480.
 */
export function Hero() {
  return (
    <section data-hero className="relative min-h-[810px] max-md:min-h-0">
      <HeroArt />
      <div aria-hidden="true" className="art-run-top-390 absolute inset-x-0 top-0 h-[min(calc(100vw*428/390),29.5rem)] bg-cover bg-top bg-no-repeat md:hidden" />
      <Container className="relative flex flex-col gap-16 pt-24 pb-20 max-md:pt-[calc(min(100vw*428/390,29.5rem)+2.5rem)]! max-md:pb-14! sm:pt-60 lg:flex-row lg:justify-between">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-text-label">{hero.label}</p>
          <h1 className="type-h1 mt-2 whitespace-pre-line text-text-primary">{hero.title}</h1>
          <p className="type-body mt-8 text-text-secondary max-lg:hidden">{hero.text}</p>
          <p data-pagefind-ignore className="type-body mt-8 text-text-secondary lg:hidden">{hero.textNarrow}</p>
          <div className="mt-8 flex flex-wrap gap-4 max-[26.875rem]:flex-col">
            <Cta href={hero.primary.href}>{hero.primary.label}</Cta>
            <Cta href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
            </Cta>
          </div>
        </div>
        <div className="flex flex-col gap-[84px] max-lg:absolute max-lg:inset-x-gutter max-lg:top-[200px] max-md:top-[114px]">
          <NetworkFigures />
          <div className="max-lg:hidden">
            <RecentlyActive />
          </div>
        </div>
      </Container>
    </section>
  );
}
