import { Container } from "@/components/layout/Container";
import { hero } from "@/data/access";

/*
 * The Access hero (Figma 7940:5320): the artwork sized to the hero (1440 x 810), a fade under
 * the menu and one at the foot, and the tapering rule closing it from x 280 to the right
 * edge. The asymmetry is deliberate (implementation note): it is not aligned to the margin.
 *
 * At 390 (8090:10973, #55) banded like the other narrow heroes: the artwork across the top
 * (exported with its fade, 456 including the 36 under the menu), the copy 12 below it and the
 * section ending 56 under the copy, with no screen-high minimum; the shorter summary.
 */
export function Hero() {
  return (
    <section data-hero className="relative min-h-[810px] overflow-hidden [--hero-shade:0rem] max-md:min-h-0">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 max-md:hidden">
        <div className="art-access-hero absolute inset-0 bg-cover bg-center bg-no-repeat" />
        <div className="fade-from-top absolute inset-x-0 top-0 h-45" />
        <div className="fade-from-bottom absolute inset-x-0 bottom-0 h-45" />
      </div>
      <div aria-hidden="true" className="art-access-top-390 h-[min(calc(100vw*456/390),31.4375rem)] bg-cover bg-top bg-no-repeat md:hidden" />
      <Container className="relative pt-24 pb-20 sm:pt-60 max-md:pt-3! max-md:pb-14!">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-text-secondary">{hero.label}</p>
          <h1 className="type-h1 mt-2 whitespace-pre-line text-text-primary">{hero.title}</h1>
          <p className="type-body mt-8 text-text-secondary max-lg:hidden">{hero.text}</p>
          <p className="type-body mt-8 text-text-secondary lg:hidden" data-pagefind-ignore>
            {hero.textNarrow}
          </p>
        </div>
      </Container>
      <div aria-hidden="true" className="horizon-rule absolute right-0 bottom-0 left-[max(0px,calc(50%-440px))] max-md:hidden" />
    </section>
  );
}
