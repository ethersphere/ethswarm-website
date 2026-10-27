import { useId } from "react";
import { Cta } from "@/components/Cta";
import { Container } from "@/components/layout/Container";
import { FadeStops, OvalStops } from "@/components/sections/shade";

/* The shade's radial ramp (7669:13689): solid to 40%, then falling away. */
const SHADE: [number, number][] = [
  [0, 1],
  [0.4, 1],
  [0.496, 0.94],
  [0.58, 0.78],
  [0.676, 0.57],
  [0.76, 0.35],
  [0.85, 0.16],
  [0.94, 0.03],
  [1, 0],
];
import { DISCORD_INVITE } from "@/data/grants";

/*
 * The hero artwork (Figma 7669:13688, replaced 13 Oct, #19) with the soft dark shapes that
 * sit on top of it (7669:13689–13691): a fade under the menu, a fade into the page at the
 * bottom, and one tilted shade over the lower arm. The two ovals that sat behind the copy
 * were deleted on purpose (the new render is dark there): don't bring them back. Image and
 * shapes fill the hero the same way (cover / slice), so they stay together at any width.
 */
function HeroArt() {
  const id = useId();
  const url = (name: string) => `url(#${id}${name})`;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-bg-page max-md:hidden">
      <div className="art-grants-hero absolute inset-0 bg-cover bg-center bg-no-repeat" />
      <svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full md:max-lg:hidden">
        <defs>
          <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
            <FadeStops to="start" />
          </linearGradient>
          <linearGradient id={`${id}bottom`} x1="0" y1="0" x2="0" y2="1">
            <FadeStops to="end" />
          </linearGradient>
          <radialGradient id={`${id}shade`}>
            <OvalStops stops={SHADE} />
          </radialGradient>
        </defs>
        <rect width="1440" height="180" fill={url("top")} fillOpacity="0.5" />
        <rect y="570" width="1440" height="240" fill={url("bottom")} />
        <ellipse
          cx="349.13"
          cy="141.61"
          rx="349.13"
          ry="141.61"
          transform="matrix(0.93476 -0.35528 0.35528 0.93476 112.2 590.04)"
          fill={url("shade")}
          fillOpacity="0.7"
        />
      </svg>
    </div>
  );
}

/*
 * At 390 (8100:5366, #56) banded like the other narrow heroes: the artwork across the top (428,
 * exported with its 235 fade), the copy 40 under it, the actions stacked across the column and
 * the section ending 56 under them, with no screen-high minimum.
 */
export function Hero() {
  return (
    <section data-hero className="relative min-h-[810px] [--hero-shade:0rem] max-md:min-h-0">
      <HeroArt />
      <div aria-hidden="true" className="art-grants-top-390 h-[min(calc(100vw*428/390),29.5rem)] bg-cover bg-top bg-no-repeat md:hidden" />
      <Container className="relative pt-24 pb-20 max-md:pt-10! max-md:pb-[58px]! sm:pt-60">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-text-label">Swarm Grants</p>
          <h1 className="type-h1 mt-2 text-text-primary">Build something real — we’ll back it</h1>
          <p className="type-body mt-8 text-text-secondary max-lg:hidden">
            The Swarm Foundation funds work that advances what&apos;s possible on the network. Useful products, essential primitives,
            infrastructure other builders depend on. The bar is substance — a clear idea, a defined scope, and evidence you
            understand the ecosystem you&apos;re building in.
          </p>
          {/* From the tablet breakpoint down, a shorter summary (#53). */}
          <p data-pagefind-ignore className="type-body mt-8 text-text-secondary lg:hidden">
            The Swarm Foundation funds work that advances what&apos;s possible on the network. The bar is substance — a clear idea and a
            defined scope.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 max-[26.875rem]:flex-col max-[26.875rem]:gap-3">
            <Cta href={DISCORD_INVITE}>Pitch your idea on Discord</Cta>
            <Cta href="/collaborations" variant="secondary">
              See who’s building
            </Cta>
          </div>
        </div>
      </Container>
      {/* Above the next section's art, which starts 10px higher and would shade it out. */}
      <div aria-hidden="true" className="horizon-rule absolute inset-x-0 bottom-0 z-10" />
    </section>
  );
}
