import Link from "@/components/Link";
import { ExternalLinkIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { otherWays } from "@/data/grants";
import { cn } from "@/utils/cn";

/*
 * "Other ways to get involved" (Figma 7560:809, "Resource row" 7669:6414). The whole row
 * is the link, with a rule under every row; on hover its edges light and the destination
 * goes bold. A row without a destination yet is plain text.
 *
 * At 390 (8100:5366, #56) rows run 24 above and below their parts, 32 under the title, with rules
 * between rows only: the section's own closing rule follows the last.
 */
export function OtherWays() {
  return (
    <section className="border-t border-line-read" aria-labelledby="other-ways">
      <Container className="pt-20 pb-[120px]">
        <SectionHeading id="other-ways" label="Beyond grants" title="Other ways to get involved" />
        <ul className="mt-12 max-md:mt-8">
          {otherWays.map((way) => {
            const row = (
              <>
                <h3 className="type-h3 text-text-primary lg:w-[220px] lg:shrink-0">{way.name}</h3>
                <p className="type-body-small min-w-0 text-text-secondary lg:ml-8 lg:w-[576px] lg:shrink-0">{way.text}</p>
                {way.destination && (
                  // "Other ways row", Layout=Spread: the destination right-aligned in a 300 column.
                  // Resource rows are white, not orange, and the mark follows the label at 6 (#26).
                  <p className="type-link flex items-center gap-1.5 text-text-primary opacity-75 transition-opacity group-hover:font-bold group-hover:opacity-100 lg:ml-auto lg:w-[300px] lg:justify-end">
                    {way.destination}
                    <ExternalLinkIcon className="size-4" />
                  </p>
                )}
              </>
            );
            const classes = "group flex flex-col gap-3 py-4 max-md:py-6 lg:flex-row lg:items-center lg:gap-0";
            // "Resource row" Hover: the edges above and below light, over the row's own rules.
            const lit = cn(classes, "row-lit outline-none [--row-gap:0px] before:inset-x-0 after:inset-x-0 after:bottom-[-1px] focus-visible:outline-1 focus-visible:outline-text-primary");
            return (
              // Every row carries its 1px rule underneath, the last one too (the frame's row stroke).
              <li key={way.name} className="border-b border-line-default max-md:last:border-b-0">
                {!way.href ? (
                  <div className={classes}>{row}</div>
                ) : /^https:\/\//.test(way.href) ? (
                  <a href={way.href} target="_blank" rel="noopener noreferrer" className={lit}>
                    {row}
                  </a>
                ) : (
                  <Link href={way.href} className={lit}>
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
