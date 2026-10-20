import Link from "@/components/Link";
import { ExternalLinkIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { otherWays } from "@/data/grants";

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
                <h3 className="type-h3 text-text-primary lg:w-[220px] lg:shrink-0">{way.name}</h3>
                <p className="type-body-small min-w-0 text-text-secondary lg:ml-8 lg:w-[576px] lg:shrink-0">{way.text}</p>
                {way.destination && (
                  // "Other ways row", Layout=Spread: the destination right-aligned in a 300 column.
                  // Resource rows are white, not orange, and the mark follows the label at 6 (#26).
                  <p className="type-link flex items-center gap-1.5 text-text-primary opacity-75 transition-opacity group-hover:font-medium group-hover:opacity-100 lg:ml-auto lg:w-[300px] lg:justify-end">
                    {way.destination}
                    <ExternalLinkIcon className="size-4" />
                  </p>
                )}
              </>
            );
            const classes = "group flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:gap-0";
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
