import Link from "@/components/Link";
import { ExternalLinkIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { otherWays } from "@/data/grants";

/** The row chevron (Figma 7561:655): 7.5 by 16, a hairline. */
function RowChevron() {
  return (
    <svg viewBox="0 0 8.5 17" fill="none" stroke="currentColor" aria-hidden="true" className="hidden h-[17px] w-[8.5px] shrink-0 text-text-secondary lg:ml-auto lg:block">
      <path d="M.5.5 8 8.5.5 16.5" />
    </svg>
  );
}

/*
 * "Other ways to get involved" (Figma 7560:809). The whole row is the link; a rule sits
 * between rows, never above the first or below the last. A row without a destination
 * yet is plain text.
 */
export function OtherWays() {
  return (
    <section className="border-t border-line-read" aria-labelledby="other-ways">
      <Container className="pt-20 pb-[120px]">
        <SectionHeading id="other-ways" label="Beyond grants" title="Other ways to get involved" />
        <ul className="mt-12 divide-y divide-line-default">
          {otherWays.map((way) => {
            const row = (
              <>
                <div className="lg:w-[220px] lg:shrink-0">
                  <h3 className="type-h3 text-text-primary">{way.name}</h3>
                  {way.destination && (
                    // Resource rows are white, not orange, and the mark follows the label at 6 (#26)
                    <p className="type-link mt-1.5 flex items-center gap-1.5 text-text-primary opacity-75 transition-opacity group-hover:font-medium group-hover:opacity-100">
                      {way.destination}
                      <ExternalLinkIcon className="size-4" />
                    </p>
                  )}
                </div>
                <p className="type-body-small min-w-0 flex-1 text-text-secondary lg:mr-8 lg:ml-8 lg:max-w-[40rem]">{way.text}</p>
                {way.href && <RowChevron />}
              </>
            );
            const classes = "group flex flex-col gap-3 py-6 lg:flex-row lg:items-center lg:gap-0";
            return (
              <li key={way.name}>
                {!way.href ? (
                  <div className={classes}>{row}</div>
                ) : /^https:\/\//.test(way.href) ? (
                  <a href={way.href} target="_blank" rel="noopener noreferrer" className={classes}>
                    {row}
                  </a>
                ) : (
                  <Link href={way.href} className={classes}>
                    {row}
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
