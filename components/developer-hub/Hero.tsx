import { useId } from "react";
import { Cta } from "@/components/Cta";
import { Container } from "@/components/layout/Container";
import { FadeStops, OvalStops } from "@/components/sections/shade";
import { hero } from "@/data/developer-hub";

/* Both ovals fall away the same way (7802:7026, 7802:7027). */
const SHADE: [number, number][] = [
  [0, 0.9],
  [0.1841, 0.8],
  [0.3769, 0.7],
  [0.5615, 0.6],
  [0.7713, 0.35],
  [0.8875, 0.15],
  [1, 0],
];

/*
 * The dot field (7802:7025, its crop as the fill sets it: the field starts 169 in and runs
 * off the right edge), two tilted ovals of page black over it, one behind the text and one
 * over the field's foot, and the eased fade at the bottom (160 tall, 70%). Field and
 * shades fill the hero the same way (cover / slice), so they stay together at any width.
 */
function HeroArt() {
  const id = useId();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-bg-page max-md:hidden">
      <div className="art-devhub-hero absolute inset-0 bg-cover bg-center bg-no-repeat" />
      <svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <radialGradient id={`${id}shade`}>
            <OvalStops stops={SHADE} />
          </radialGradient>
          <linearGradient id={`${id}fade`} x1="0" y1="0" x2="0" y2="1">
            <FadeStops to="end" />
          </linearGradient>
        </defs>
        <ellipse cx="481.15" cy="429.78" rx="282.32" ry="411.33" transform="rotate(-74.53 481.15 429.78)" fill={`url(#${id}shade)`} />
        <ellipse cx="1423.39" cy="704.38" rx="337.38" ry="432.07" transform="rotate(-74.53 1423.39 704.38)" fill={`url(#${id}shade)`} fillOpacity="0.6" />
        <rect x="0" y="650" width="1440" height="160" fill={`url(#${id}fade)`} fillOpacity="0.7" />
      </svg>
    </div>
  );
}

/*
 * The Developer Hub hero (Figma 7802:7023): label, H1, the pitch and two actions. "Start
 * with the docs" leaves the site; "See what's live" scrolls to Build with (implementation
 * note). The tapering horizon closes it across the full width.
 *
 * At 390 (8079:8778, #49) banded like the other narrow heroes: the dot field across the top
 * (exported with its fades), the copy from 468 with a shorter summary written for the width,
 * the two actions stacked across the column.
 */
export function Hero() {
  return (
    <section data-hero className="relative min-h-[810px] overflow-hidden [--hero-shade:10rem] max-md:min-h-0">
      <HeroArt />
      <div aria-hidden="true" className="art-devhub-top-390 h-[min(calc(100vw*428/390),29.5rem)] bg-cover bg-top bg-no-repeat md:hidden" />
      <Container className="relative pt-24 pb-20 max-md:pt-10! max-md:pb-14! sm:pt-60">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-text-secondary">{hero.label}</p>
          <h1 className="type-h1 mt-2 text-text-primary">{hero.title}</h1>
          <p className="type-body mt-8 text-text-secondary max-lg:hidden">{hero.text}</p>
          <p data-pagefind-ignore className="type-body mt-8 text-text-secondary lg:hidden">{hero.textNarrow}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4 max-[26.875rem]:flex-col">
          <Cta href={hero.docs.href}>{hero.docs.label}</Cta>
          <Cta href={hero.live.href} variant="secondary">
            {hero.live.label}
          </Cta>
        </div>
      </Container>
      <div aria-hidden="true" className="horizon-rule absolute inset-x-0 bottom-0" />
    </section>
  );
}
