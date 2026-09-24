import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { nextStepsFor } from "@/lib/where-to-go-next";

type WhereToGoNextProps = {
  /** The page this section sits on; its cards come from content/where-to-go-next.json. */
  page: string;
  title?: string;
};

/* "Where to go next", from the Figma page section and "Card / Destination" component. */
export function WhereToGoNext({ page, title = "This page is one part of the picture" }: WhereToGoNextProps) {
  const steps = nextStepsFor(page);
  if (!steps) return null;

  return (
    <section className="border-t border-border bg-page-bg" aria-labelledby="where-to-go-next">
      <Container className="py-20">
        <p className="type-label text-text-muted uppercase">Where to go next</p>
        <h2 id="where-to-go-next" className="type-h2 mt-3 text-text-primary">
          {title}
        </h2>
        {steps.description && <p className="type-body mt-2 text-text-secondary">{steps.description}</p>}

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.cards.map((card) => {
            const label = (
              <>
                Go to this page<span className="sr-only">: {card.name}</span>
              </>
            );
            // The link covers the whole card, so the card is one click target.
            const linkClass = "type-link-small mt-auto pt-6 after:absolute after:inset-0 group-hover:underline";
            return (
              <li
                key={card.href}
                className="group relative flex flex-col lg:min-h-[16.875rem] rounded-md border border-border bg-surface p-6 hover:border-border-strong"
              >
                <p className="type-label text-text-muted uppercase">{card.name}</p>
                <hr className="mt-4 border-border" />
                <p className="type-body-small mt-4 text-text-secondary">{card.reason}</p>
                {card.external ? (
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
