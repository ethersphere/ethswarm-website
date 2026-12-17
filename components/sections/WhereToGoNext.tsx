import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { nextStepsFor } from "@/lib/where-to-go-next";
import { cn } from "@/utils/cn";

function Chevron({ suggested }: { suggested: boolean }) {
  return (
    <svg viewBox="0 0 8.5 17" fill="none" stroke="currentColor" aria-hidden="true" className={cn("absolute top-1/2 right-[31px] h-[17px] w-[8.5px] -translate-y-1/2 max-lg:text-text-secondary max-md:right-[1px]", suggested ? "text-text-primary" : "text-text-label")}>
      <path d="M.5.5 8 8.5.5 16.5" />
    </svg>
  );
}

/*
 * "Where to go next", from the hi-fi "Section / Where to go next" and "Card / Destination"
 * (Figma 7560:821 on the Grants frame): four destinations, two by two, over a dot field
 * that fades out behind the cards. Title, description and cards come from each page's
 * entry in content/where-to-go-next.json; its `tone` belongs to the wireframes and is
 * not used by this design.
 *
 * The first card is the suggested route, permanently (Andrea, #12): its label line sits at
 * text/primary, the other three at text/secondary, and so does its chevron (#13); fill,
 * border and description are the same on all four. The whole card is the link, so the
 * other chevrons are text/label (#19).
 *
 * At 390 (Vision 8034:5914, Inside Swarm 8034:6921; Andrea, #48) the destinations are rows, not
 * cards: a rule above each, the page's name over its line, and only the suggested route keeps
 * its description; the chevrons at text/secondary, 1 thick like the page's others.
 *
 * At 768 (VISION · 768 8113:5985; Andrea, #63) one column: the four cards full width, demoted (no
 * fill, a flat outline), each as tall as its own copy; the page's name and the description at
 * text/muted, the suggested route still marked by its brighter line, all chevrons text/secondary.
 * The dot field and its falloff sit at the bottom left, flush with the section's foot, however
 * tall the stack grows (exported with the falloff, styles/images/dots-next-768).
 */
export function WhereToGoNext({ page }: { page: string }) {
  const steps = nextStepsFor(page);
  if (!steps) return null;

  return (
    <section data-pagefind-ignore="all" className="relative border-t border-line-read" aria-labelledby="where-to-go-next">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="art-dots-next absolute inset-x-0 bottom-0 h-[510px] bg-cover bg-center bg-no-repeat max-lg:hidden" />
        <div className="art-dots-next-768 absolute bottom-0 left-0 hidden h-[272px] w-[768px] bg-size-[768px_272px] bg-no-repeat md:max-lg:block" />
        <div className="absolute inset-x-0 bottom-5 flex h-[430px] justify-center max-lg:hidden">
          <div className="w-[1280px] shrink-0 bg-bg-page blur-[40px]" />
        </div>
      </div>
      <Container className="relative py-20">
        <p className="type-label text-green-name">Where to go next</p>
        <h2 id="where-to-go-next" className="type-h2 mt-3 text-text-primary">
          {steps.title}
        </h2>
        {steps.description && <p className="type-body mt-3 text-text-secondary">{steps.description}</p>}

        <ul className="mt-12 grid gap-5 max-md:gap-0 lg:grid-cols-2">
          {steps.cards.map((card, i) => {
            const body = (
              <>
                <p className={cn("type-label-value flex flex-wrap items-center gap-x-2 max-md:flex-col max-md:items-start max-md:gap-1.5", i === 0 ? "text-text-primary" : "text-text-secondary")}>
                  <span className="uppercase max-lg:text-text-muted max-md:type-label">{card.label}</span>
                  <span aria-hidden="true" className="text-text-muted max-md:hidden">
                    —
                  </span>
                  <span className="max-md:type-h3 max-md:tracking-normal max-md:text-text-primary">{card.link}</span>
                </p>
                {card.text && <p className={cn("type-body-small mt-4 text-text-secondary max-lg:text-text-muted max-md:mt-1.5", i > 0 && "max-md:hidden")}>{card.text}</p>}
                {card.href && <Chevron suggested={i === 0} />}
              </>
            );
            const classes =
              "lit-border lit-border-hover relative block h-full min-h-[145px] border bg-bg-surface pt-8 pb-[31px] pr-[72px] pl-8 transition-colors outline-none hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-text-primary md:max-lg:min-h-0 md:max-lg:border-line-default md:max-lg:bg-transparent md:max-lg:[border-image:none] md:max-lg:py-6 md:max-lg:hover:bg-bg-surface max-md:min-h-0 max-md:border-0 max-md:bg-transparent max-md:[border-image:none] max-md:py-5 max-md:pr-[22px] max-md:pl-0 max-md:hover:bg-transparent";
            return (
              <li key={card.href ?? i} className="max-md:border-t max-md:border-line-read">
                {!card.href ? (
                  <div className={classes}>{body}</div>
                ) : card.external ? (
                  <a href={card.href} target="_blank" rel="noopener noreferrer" className={classes}>
                    {body}
                  </a>
                ) : (
                  <Link href={card.href} className={classes}>
                    {body}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
