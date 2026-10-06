import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { nextStepsFor } from "@/lib/where-to-go-next";
import { cn } from "@/utils/cn";

/*
 * "Where to go next", from the Figma page section and "Card / Destination" component.
 * Title, description, cards and background variant come from each page's wireframe
 * (content/where-to-go-next.json).
 */
export function WhereToGoNext({ page }: { page: string }) {
  const steps = nextStepsFor(page);
  if (!steps) return null;
  const onPage = steps.tone === "page";

  return (
    <section className={onPage ? "bg-bg-page" : "bg-bg-surface"} aria-labelledby="where-to-go-next">
      <Container className="py-20">
        <p className="type-label text-text-muted uppercase">Where to go next</p>
        <h2 id="where-to-go-next" className="type-h2 mt-3 text-text-primary">
          {steps.title}
        </h2>
        {steps.description && <p className="type-body mt-2 text-text-secondary">{steps.description}</p>}

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.cards.map((card, i) => {
            const label = (
              <>
                {card.link}
                <span className="sr-only"> ({card.label})</span>
              </>
            );
            // The link covers the whole card, so the card is one click target.
            const linkClass = "type-body-small mt-auto pt-6 text-accent-default after:absolute after:inset-0 group-hover:underline";
            return (
              <li
                key={card.href ?? i}
                className={cn(
                  "group relative flex flex-col rounded-md border border-line-default p-6 hover:border-line-strong lg:min-h-[16.875rem]",
                  onPage ? "bg-bg-surface" : "bg-bg-page",
                )}
              >
                <p className="type-label text-text-muted uppercase">{card.label}</p>
                <hr className="mt-4 border-line-default" />
                <p className="type-body-small mt-4 text-text-secondary">{card.text}</p>
                {!card.href ? (
                  <span className="type-body-small mt-auto pt-6 text-accent-default">{card.link}</span>
                ) : card.external ? (
                  <a href={card.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {label}
                  </a>
                ) : (
                  <Link href={card.href} className={linkClass}>
                    {label}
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
