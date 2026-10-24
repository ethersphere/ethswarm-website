import { Cta } from "@/components/Cta";
import { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { ecosystem } from "@/data/landing";

/*
 * "Ecosystem highlights" (Figma 7669:10456): six cards on bg/surface-quiet, a step darker
 * than bg/surface, so the card is implied rather than drawn, each with two lit hairlines
 * (.quiet-edges). The logos are the projects' own marks, exported from the frame.
 * At 390 (8034:5532) the cards stack 16 apart, as tall as their text, the name 4 under its
 * role, the mark 52 x 59, the text at 14/20 in at least five lines' height.
 */
export function Ecosystem() {
  return (
    <section className="py-20" aria-labelledby="ecosystem-highlights">
      <Container>
        <h2 id="ecosystem-highlights" className="type-h2 text-text-primary">
          {ecosystem.title}
        </h2>
        <ul className="mt-12 grid gap-5 max-md:mt-8 max-md:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ecosystem.cards.map((card) => (
            <li key={card.name} className="quiet-edges min-h-[243px] bg-bg-surface-quiet p-6 max-md:min-h-0">
              <div className="flex items-start justify-between gap-0.5">
                <div className="min-w-0">
                  <p className="type-label text-text-muted">{card.role}</p>
                  <h3 className="type-h3 text-text-primary max-md:mt-1">{card.name}</h3>
                </div>
                <img src={sitePath(`/images/landing/logo-${card.logo}.webp`)} alt="" width={55} height={55} loading="lazy" className="size-[55px] shrink-0 object-contain max-md:h-[59px] max-md:w-[52px]" />
              </div>
              <p className="type-body-small mt-4 text-text-secondary max-md:min-h-25 max-md:leading-5">{card.text}</p>
            </li>
          ))}
        </ul>
        <Cta href={ecosystem.action.href} variant="secondary" className="mt-12 max-md:mt-10">
          {ecosystem.action.label}
        </Cta>
      </Container>
    </section>
  );
}
