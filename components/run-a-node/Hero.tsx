import { useId } from "react";
import { Cta } from "@/components/Cta";
import { LiveFigure } from "@/components/LiveFigure";
import { Container } from "@/components/layout/Container";
import { OvalStops } from "@/components/sections/shade";
import { hero } from "@/data/run-a-node";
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
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-bg-page">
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
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <p className="type-label whitespace-nowrap text-text-secondary">{label}</p>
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
 * "Recently connected" (7802:6853) is left out: no source gives the latest connections
 * with a place (docs/missing-content.md).
 */
function NetworkFigures() {
  const stats = useLive(rewardStats);
  const ok = stats.status === "ok" ? stats.value : null;
  const unavailable = stats.status === "error" ? "unavailable" : " ";
  return (
    <div className="flex flex-wrap gap-8 lg:w-[550px] lg:flex-nowrap">
      <Figure label="Last paid to one node" note={ok ? paidAt(ok.lastTime) : unavailable}>
        <LiveFigure state={stats} format={(v) => `${bzz.format(v.lastAmount)} BZZ`} className="min-w-[7.25rem]" />
      </Figure>
      <Figure label="Paid to node operators" note={ok ? "since launch" : unavailable}>
        <LiveFigure state={stats} format={(v) => `${bzzWhole.format(v.total)} BZZ`} className="min-w-[11.375rem]" />
      </Figure>
    </div>
  );
}

/* The Run a Node hero (Figma 7802:6826). */
export function Hero() {
  return (
    <section data-hero className="relative min-h-[810px]">
      <HeroArt />
      <Container className="relative flex flex-col gap-16 pt-24 pb-20 sm:pt-60 lg:flex-row lg:justify-between">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-text-label">{hero.label}</p>
          <h1 className="type-h1 mt-2 whitespace-pre-line text-text-primary">{hero.title}</h1>
          <p className="type-body mt-8 text-text-secondary">{hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Cta href={hero.primary.href}>{hero.primary.label}</Cta>
            <Cta href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
            </Cta>
          </div>
        </div>
        <NetworkFigures />
      </Container>
    </section>
  );
}
