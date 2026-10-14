import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { principles } from "@/data/landing";

function Chevron() {
  return (
    <svg viewBox="0 0 7 12" fill="none" stroke="currentColor" aria-hidden="true" className="h-[11px] w-1.5 shrink-0 text-accent-default">
      <path d="M.5.5 6 6 .5 11.5" />
    </svg>
  );
}

/*
 * "Core principles" (Figma 7669:10421, "Ledger row" 7639:5008): four rows, each a
 * principle, what it means, and where to read more. A row with a destination lights its
 * rules on hover (.row-lit); none has one recorded yet, so the reading line is plain text.
 */
export function Principles() {
  return (
    <section className="py-20" aria-labelledby="core-principles">
      <Container>
        <SectionHeading id="core-principles" label={principles.label} title={principles.title} />
        <ul className="mt-12 divide-y divide-line-read">
          {principles.rows.map((row) => {
            const body = (
              <>
                <div className="lg:w-[280px] lg:shrink-0">
                  <p className="type-label text-text-secondary">{row.label}</p>
                  <h3 className="type-h3 mt-2 text-text-primary">{row.title}</h3>
                </div>
                <p className="type-body text-text-secondary lg:ml-20 lg:w-[480px] lg:shrink-0">{row.text}</p>
                <p className="type-link flex items-center gap-2 text-text-secondary lg:ml-auto lg:pr-4">
                  {row.action.label}
                  {row.action.href && <Chevron />}
                </p>
              </>
            );
            const classes = "flex flex-col gap-4 py-5 lg:flex-row lg:items-start lg:gap-0";
            return (
              <li key={row.label}>
                {row.action.href ? (
                  <Link href={row.action.href} className={`${classes} row-lit [--row-gap:0px] outline-none`}>
                    {body}
                  </Link>
                ) : (
                  <div className={classes}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
