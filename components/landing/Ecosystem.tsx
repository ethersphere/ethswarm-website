import { Cta } from "@/components/Cta";
import { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { ecosystem } from "@/data/landing";

/*
 * "Ecosystem highlights" (Figma 7669:10456): six cards on bg/surface-quiet, a step darker
 * than bg/surface, so the card is implied rather than drawn, each with two lit hairlines
 * (.quiet-edges). The logos are the projects' own marks, exported from the frame.
 * At 390 (8034:5532) the cards stack 16 apart, as tall as their text, the name 4 under its
 * role, each mark at its own shape, the text at 14/20 in at least five lines' height.
 * At 768 (8113:5419) two across, 16 apart and 32 under the heading, each card 223 tall.
 */
/* At 390 each mark keeps its own shape, as the frame sizes it (the exports are 3x); 55 x 55 otherwise. */
const MARKS: Record<string, [number, number]> = { metaprovide: [52, 59], shtuka: [55, 46] };

export function Ecosystem() {
  return (
    <section className="py-20" aria-labelledby="ecosystem-highlights">
      <Container>
        <h2 id="ecosystem-highlights" className="type-h2 text-text-primary">
          {ecosystem.title}
        </h2>
        <ul className="mt-12 grid gap-5 max-lg:mt-8 max-lg:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ecosystem.cards.map((card) => (
            <li key={card.name} className="quiet-edges min-h-[243px] bg-bg-surface-quiet p-6 max-lg:min-h-[223px] max-md:min-h-0">
              <div className="flex items-start justify-between gap-0.5">
                <div className="min-w-0">
                  <p className="type-label text-text-muted">{card.role}</p>
                  <h3 className="type-h3 text-text-primary max-md:mt-1">{card.name}</h3>
                </div>
                <img
                  src={sitePath(`/images/landing/logo-${card.logo}.webp`)}
                  alt=""
                  width={(MARKS[card.logo] ?? [55, 55])[0]}
                  height={(MARKS[card.logo] ?? [55, 55])[1]}
                  loading="lazy"
                  className="shrink-0 object-contain md:size-[55px]"
                />
              </div>
              <p className="type-body-small mt-4 text-text-secondary max-md:min-h-25 max-md:leading-5">{card.text}</p>
            </li>
          ))}
        </ul>
        <Cta href={ecosystem.action.href} variant="secondary" className="mt-12 max-lg:mt-10">
          {ecosystem.action.label}
        </Cta>
      </Container>
    </section>
  );
}
