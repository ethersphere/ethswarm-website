import { useEffect, useRef } from "react";
import { Container } from "@/components/layout/Container";
import { Cta } from "@/components/Cta";
import { Telemetry } from "@/components/landing/Telemetry";
import { hero } from "@/data/landing";
import type { Sla } from "@/lib/sla/load";

/*
 * The Landing hero (Figma 7669:10386): the artwork with its shading baked in (export of
 * "clip — hero art", "clip — top shade" and the shade beside it, 1440x874 from the top of
 * the frame, so it starts under the menu), the copy, and the telemetry band along its foot.
 * At 390 its own artwork and geometry (8034:5240, styles/globals.css).
 */
export function Hero({ sla }: { sla: Sla }) {
  const art = useRef<HTMLDivElement>(null);
  useThermalReveal(art);
  return (
    <section data-hero className="relative min-h-[838px] overflow-hidden">
      <div ref={art} aria-hidden="true" className="art-landing-hero absolute inset-x-0 -top-9 bottom-0 touch-pan-y bg-cover bg-center bg-no-repeat select-none" />
      {/* The copy lets the pointer through to the artwork, except on its words and buttons. */}
      <Container className="pointer-events-none relative pt-24 pb-60 *:pointer-events-auto sm:pt-[280px]">
        {/* At 390 (8034:5249) the title and summary break after "Decentralized" and "does,", and the
            buttons stack across the column. */}
        <div className="max-w-[29.5rem]">
          <h1 className="type-h1 text-text-primary max-md:max-w-[16.5rem]">{hero.title}</h1>
          <p className="type-body mt-2 text-text-secondary max-md:max-w-[13.75rem] max-md:leading-6">{hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-4 max-lg:mt-4 max-[26.875rem]:flex-col max-[26.875rem]:gap-2">
            <Cta href={hero.primary.href}>{hero.primary.label}</Cta>
            <Cta href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
            </Cta>
          </div>
        </div>
      </Container>
      <Telemetry sla={sla} />
    </section>
  );
}

type ThermalHero = { destroy: () => void } | null;
type Mount = (host: HTMLElement, opts: { sources: { image: string; pivot: string; flowers: string }[]; params?: Record<string, unknown> }) => ThermalHero;

/* Below 768 the page serves the narrow artwork (styles/globals.css), and the reveal its own fields. */
const NARROW = "(max-width: 47.99rem)";

/*
 * The hero's thermal reveal (Andrea, #54): her module (public/hero/hero-reveal.js, as delivered)
 * draws the artwork on a canvas over the hero and opens a circular window onto its thermal state
 * under the pointer, or a press on touch; the foliage sways. Its two baked fields (where each leaf
 * cluster hinges, and the pale leaves the heat must leave alone) were baked from the images this
 * page serves, one set per artwork, with her bake.py. It draws the image the page already shows
 * (read from the computed background, so it is the right file for the screen and needs no second
 * download) and copies its crop from the CSS. Without WebGL, or if a file fails, it removes itself
 * and the CSS background stays. Crossing 768 swaps the artwork, so it mounts again; the hint (the
 * reveal opening by itself once, to show it is there) plays on the first mount only.
 */
function useThermalReveal(art: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const host = art.current;
    if (!host) return;
    let hero: ThermalHero = null;
    let gone = false;
    let first = true;
    const narrow = matchMedia(NARROW);
    const field = (name: string) => new URL(`hero/${narrow.matches ? "mobile-" : ""}${name}.png`, document.baseURI).href;
    const mount = async () => {
      hero?.destroy();
      hero = null;
      const image = /url\(["']?(.*?)["']?\)/.exec(getComputedStyle(host).backgroundImage)?.[1];
      if (!image) return;
      try {
        const { mountThermalHero } = (await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ new URL("hero/hero-reveal.js", document.baseURI).href)) as { mountThermalHero: Mount };
        if (gone) return;
        hero = mountThermalHero(host, { sources: [{ image, pivot: field("pivot"), flowers: field("flowers") }], params: first ? {} : { hint: false } });
        first = false;
      } catch {
        // The module did not load: the CSS background stays, as without WebGL.
      }
    };
    mount();
    narrow.addEventListener("change", mount);
    return () => {
      gone = true;
      narrow.removeEventListener("change", mount);
      hero?.destroy();
    };
  }, [art]);
}
