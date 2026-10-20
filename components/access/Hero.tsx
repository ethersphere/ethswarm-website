import { Container } from "@/components/layout/Container";
import { hero } from "@/data/access";

/*
 * The Access hero (Figma 7940:5320): the artwork sized to the hero (1440 x 810), a fade under
 * the menu and one at the foot, and the tapering rule closing it from x 280 to the right
 * edge. The asymmetry is deliberate (implementation note): it is not aligned to the margin.
 */
export function Hero() {
  return (
    <section data-hero className="relative min-h-[810px] overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="art-access-hero absolute inset-0 bg-cover bg-center bg-no-repeat" />
        <div className="fade-from-top absolute inset-x-0 top-0 h-45" />
        <div className="fade-from-bottom absolute inset-x-0 bottom-0 h-45" />
      </div>
      <Container className="relative pt-24 pb-20 sm:pt-60">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-text-secondary">{hero.label}</p>
          <h1 className="type-h1 mt-2 whitespace-pre-line text-text-primary">{hero.title}</h1>
          <p className="type-body mt-8 text-text-secondary">{hero.text}</p>
        </div>
      </Container>
      <div aria-hidden="true" className="horizon-rule absolute right-0 bottom-0 left-[max(0px,calc(50%-440px))]" />
    </section>
  );
}
