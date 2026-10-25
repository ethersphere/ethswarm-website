import { Container } from "@/components/layout/Container";
import { hero } from "@/data/inside-swarm";

/* The Inside Swarm hero (Figma 7649:9885): artwork and its two fades exported as one layer. At 390 (8034:6237) banded, the title 4 under its label (styles/globals.css). */
export function Hero() {
  return (
    <section data-hero className="relative min-h-[810px] [--hero-shade:11.25rem]">
      <div aria-hidden="true" className="art-inside-hero pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat" />
      <Container className="relative pt-24 pb-20 sm:pt-60">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-text-label">{hero.label}</p>
          <h1 className="type-h1 mt-2 text-text-primary max-md:mt-1">{hero.title}</h1>
          <p className="type-body mt-8 text-text-secondary max-lg:mt-3 max-md:mt-9">{hero.text}</p>
        </div>
      </Container>
    </section>
  );
}
