import { useId } from "react";
import { Cta } from "@/components/Cta";
import { Container } from "@/components/layout/Container";
import { FadeStops, OvalStops, SPOT } from "@/components/sections/shade";
import { hero } from "@/data/tokenomics";

/*
 * The hero artwork (Figma 7871:13403) with the dark shapes over it: a fade under the menu,
 * a fade into the page at the foot, and the oval behind the text (7871:13405–13407).
 * Image and shapes fill the hero the same way (cover / slice), so they stay together.
 */
function HeroArt() {
  const id = useId();
  const url = (name: string) => `url(#${id}${name})`;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-bg-page max-md:hidden">
      <div className="art-tokenomics-hero absolute inset-0 bg-cover bg-center bg-no-repeat" />
      <svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full md:max-lg:hidden">
        <defs>
          <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
            <FadeStops to="start" />
          </linearGradient>
          <linearGradient id={`${id}bottom`} x1="0" y1="0" x2="0" y2="1">
            <FadeStops to="end" />
          </linearGradient>
          <radialGradient id={`${id}spot`}>
            <OvalStops stops={SPOT} />
          </radialGradient>
        </defs>
        <rect width="1440" height="180" fill={url("top")} fillOpacity="0.5" />
        <rect y="570" width="1440" height="240" fill={url("bottom")} />
        <ellipse cx="376" cy="425.5" rx="416" ry="344.5" fill={url("spot")} />
      </svg>
    </div>
  );
}

/*
 * The Tokenomics hero (Figma 7871:13402).
 *
 * At 390 (8079:9513, #49) banded like the other narrow heroes: the artwork across the top
 * (420, exported with its fades), the copy 48 under it, the two actions stacked across the column.
 */
export function Hero() {
  return (
    <section data-hero className="relative min-h-[810px] [--hero-shade:0rem] max-md:min-h-0">
      <HeroArt />
      <div aria-hidden="true" className="art-tokenomics-top-390 h-[min(calc(100vw*420/390),29rem)] bg-cover bg-top bg-no-repeat md:hidden" />
      <Container className="relative pt-24 pb-20 max-md:pt-12! max-md:pb-14! sm:pt-60">
        <div className="max-w-[35.375rem]">
          <p className="type-label text-text-label">{hero.label}</p>
          <h1 className="type-h1 mt-2 text-text-primary">{hero.title}</h1>
          <p className="type-body mt-8 text-text-secondary max-lg:hidden">{hero.text}</p>
          {/* 472 at 768, as on every page hero (Andrea, #74). */}
          <p data-pagefind-ignore className="type-body mt-8 text-text-secondary md:max-lg:max-w-[29.5rem] lg:hidden">{hero.textNarrow}</p>
          <div className="mt-8 flex flex-wrap gap-4 max-[26.875rem]:flex-col">
            <Cta href={hero.primary.href}>{hero.primary.label}</Cta>
            <Cta href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
            </Cta>
          </div>
        </div>
      </Container>
    </section>
  );
}
