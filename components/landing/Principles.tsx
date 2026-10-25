import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { principles } from "@/data/landing";

function Chevron() {
  return (
    // A 16px box with the 6px chevron centred, as the "Destination icon" in the frame.
    <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center">
      <svg viewBox="0 0 7 12" fill="none" stroke="currentColor" className="h-[11px] w-1.5 text-accent-default group-hover:text-accent-hover group-hover:[stroke-width:1.5]">
        <path d="M.5.5 6 6 .5 11.5" />
      </svg>
    </span>
  );
}

/*
 * "Core principles" (Figma 7669:10421, "Ledger row" 7639:5008): four rows, each a
 * principle, what it means, and where to read more. A row with a destination lights its
 * rules on hover (.row-lit), clipped to the column as the component clips them, and its
 * reading line turns text/primary and heavier (Bold in Figma; Medium is the heaviest
 * self-hosted weight).
 */
export function Principles() {
  return (
    <section className="py-20" aria-labelledby="core-principles">
      <Container>
        <SectionHeading id="core-principles" label={principles.label} title={principles.title} />
        <ul className="mt-12 divide-y divide-line-read max-lg:mt-8 max-md:mt-9">
          {principles.rows.map((row) => {
            const body = (
              <>
                <div className="md:max-lg:row-span-2 lg:w-[280px] lg:shrink-0">
                  <p className="type-label text-text-secondary">{row.label}</p>
                  <h3 className="type-h3 mt-2 text-text-primary">{row.title}</h3>
                </div>
                <p className="type-body text-text-secondary lg:ml-20 lg:w-[480px] lg:shrink-0">{row.text}</p>
                <p className="type-link flex items-center gap-1.5 text-text-secondary transition-colors group-hover:font-medium group-hover:text-text-primary max-lg:h-11 lg:ml-auto lg:pr-4">
                  {row.action.label}
                  {row.action.href && <Chevron />}
                </p>
              </>
            );
            // At 390 (8034:5466) 12 between the parts, the reading line in its 44 row. At 768 (8113:5419;
            // Andrea, #63) still a row: the principle in 240, the prose and its reading line in 432, 32 apart.
            const classes = "flex flex-col gap-4 py-5 max-md:gap-3 md:max-lg:grid md:max-lg:grid-cols-[15rem_27rem] md:max-lg:gap-x-8 md:max-lg:gap-y-4 lg:flex-row lg:items-start lg:gap-0";
            return (
              <li key={row.label}>
                {row.action.href ? (
                  <Link href={row.action.href} className={`${classes} group row-lit [--row-gap:0px] outline-none before:inset-x-0 after:inset-x-0`}>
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
