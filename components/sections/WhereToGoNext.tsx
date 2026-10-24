import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { nextStepsFor } from "@/lib/where-to-go-next";
import { cn } from "@/utils/cn";

function Chevron({ suggested }: { suggested: boolean }) {
  return (
    <svg viewBox="0 0 8.5 17" fill="none" stroke="currentColor" aria-hidden="true" className={cn("absolute top-1/2 right-[31px] h-[17px] w-[8.5px] -translate-y-1/2 max-md:right-[1px] max-md:text-text-secondary", suggested ? "text-text-primary" : "text-text-label")}>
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
 */
export function WhereToGoNext({ page }: { page: string }) {
  const steps = nextStepsFor(page);
  if (!steps) return null;

  return (
    <section className="relative border-t border-line-read" aria-labelledby="where-to-go-next">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="art-dots-next absolute inset-x-0 bottom-0 h-[510px] bg-cover bg-center bg-no-repeat" />
        <div className="absolute inset-x-0 bottom-5 flex h-[430px] justify-center">
          <div className="w-[1280px] shrink-0 bg-bg-page blur-[40px]" />
        </div>
      </div>
      <Container className="relative py-20">
        <p className="type-label text-green-name">Where to go next</p>
        <h2 id="where-to-go-next" className="type-h2 mt-3 text-text-primary">
          {steps.title}
        </h2>
        {steps.description && <p className="type-body mt-3 text-text-secondary">{steps.description}</p>}

        <ul className="mt-12 grid gap-5 max-md:gap-0 md:grid-cols-2">
          {steps.cards.map((card, i) => {
            const body = (
              <>
                <p className={cn("type-label-value flex flex-wrap items-center gap-x-2 max-md:flex-col max-md:items-start max-md:gap-1.5", i === 0 ? "text-text-primary" : "text-text-secondary")}>
                  <span className="uppercase max-md:type-label max-md:text-text-muted">{card.label}</span>
                  <span aria-hidden="true" className="text-text-muted max-md:hidden">
                    —
                  </span>
                  <span className="max-md:type-h3 max-md:tracking-normal max-md:text-text-primary">{card.link}</span>
                </p>
                {card.text && <p className={cn("type-body-small mt-4 text-text-secondary max-md:mt-1.5 max-md:text-text-muted", i > 0 && "max-md:hidden")}>{card.text}</p>}
                {card.href && <Chevron suggested={i === 0} />}
              </>
            );
            const classes =
              "lit-border lit-border-hover relative block h-full min-h-[145px] border bg-bg-surface pt-8 pb-[31px] pr-[72px] pl-8 transition-colors outline-none hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-text-primary max-md:min-h-0 max-md:border-0 max-md:bg-transparent max-md:[border-image:none] max-md:py-5 max-md:pr-[22px] max-md:pl-0 max-md:hover:bg-transparent";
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
