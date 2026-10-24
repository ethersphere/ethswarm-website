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
  return (
    <section data-hero className="relative min-h-[838px] overflow-hidden">
      <div aria-hidden="true" className="art-landing-hero pointer-events-none absolute inset-x-0 -top-9 bottom-0 bg-cover bg-center bg-no-repeat" />
      <Container className="relative pt-24 pb-60 sm:pt-[280px]">
        {/* At 390 (8034:5249) the title and summary break after "Decentralized" and "does,", and the
            buttons stack across the column. */}
        <div className="max-w-[29.5rem]">
          <h1 className="type-h1 text-text-primary max-md:max-w-[16.5rem]">{hero.title}</h1>
          <p className="type-body mt-2 text-text-secondary max-md:max-w-[13.75rem] max-md:leading-6">{hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-4 max-md:mt-4 max-md:flex-col max-md:gap-2">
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
