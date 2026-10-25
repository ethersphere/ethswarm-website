import { Fragment } from "react";
import Link from "@/components/Link";
import { DestinationMark, type LinkKind } from "@/components/sections/TextLink";
import { cn } from "@/utils/cn";

/** `noMark`: no destination yet and no mark either (a mark would invite a click that does nothing). */
export type Resource = { name: string; text: string; destination: string; href?: string; kind?: LinkKind; noMark?: boolean };

/*
 * "Resource row" (Figma 7669:6414, Layout=Spread): name, one-line description, and the
 * destination tag in a 300 column flush right, so the marks line up (a longer address widens
 * it rather than running into the description). The whole row
 * is the link. The tag is white, not orange (#23, #24): text/primary at 75% at rest, full
 * and heavier on hover, when the rules above and below the row light up (.row-lit).
 * Figma sets the hover tag in JetBrains Mono Bold; only 400–500 are self-hosted, so it is
 * Medium here. A row that stays on the site ends in the chevron (Developer Hub's Paper Library rows, #19).
 */
/* `meta`: the description as a short uppercase label line (Access) instead of body text.
   `large`: the name as H3 (Developer Hub's Resources), not body.
   `card`: at 390 the row is a card (Access, #55): the lit 1px edge, 20 inside, the name on H3
   and the description back to body small, so it reads as a gloss rather than a tag. At 768
   (Access 8119:11300; #66) still a row: name over its label line in 320, the address flush right on that line. */
export function ResourceRow({ resource, meta = false, large = false, card = false, className }: { resource: Resource; meta?: boolean; large?: boolean; card?: boolean; className?: string }) {
  const { name, text, destination, href, kind, noMark } = resource;
  const body = (
    <>
      {/* At 390 a name leads at 16 (H3) over its 14 description, as on Developer Hub's Resources (#52). */}
      <p className={cn("text-text-primary lg:w-[220px] lg:shrink-0", large ? "type-h3" : "type-body", !large && (!meta || card) && "max-md:type-h3")}>{name}</p>
      <p className={cn("min-w-0 flex-1 text-text-secondary", meta ? "type-label uppercase" : "type-body-small", card && "max-md:type-body-small max-md:tracking-normal max-md:normal-case")}>{text}</p>
      <p className={cn("type-link flex items-center gap-1.5 text-text-primary opacity-75 transition-opacity group-hover:font-medium group-hover:opacity-100 max-md:block lg:min-w-[300px] lg:shrink-0 lg:justify-end lg:whitespace-nowrap", meta && "md:max-lg:col-start-2 md:max-lg:row-span-2 md:max-lg:row-start-1 md:max-lg:self-end md:max-lg:justify-end md:max-lg:text-right")}>
        {/* Below desktop width a long address may break (Access: docs.ethswarm.org/docs/desktop/introduction), so its mark stays on screen;
            at 390 the mark follows the last line, 6 from the text (#49), rather than the column's edge. It breaks after
            a slash, never inside a word ("introduct / ion", Gasper's pixel check). */}
        <span className="min-w-0 [overflow-wrap:anywhere] lg:[overflow-wrap:normal]">
          {destination.split("/").map((part, i, all) => (
            <Fragment key={i}>
              {part}
              {i < all.length - 1 && (
                <>
                  /<wbr />
                </>
              )}
            </Fragment>
          ))}
        </span>
        {noMark ? <span aria-hidden="true" className="size-4 shrink-0 max-md:inline-block max-md:align-top" /> : <DestinationMark kind={kind} className="max-md:relative max-md:top-px max-md:ml-1.5 max-md:inline max-md:align-top" />}
      </p>
    </>
  );
  // At 390 a row runs 24 above and below its rule, 12 between its parts, so it reads as a unit (#49).
  const classes = cn(
    "group flex flex-col gap-2 py-4 max-md:gap-3 max-md:py-6 lg:flex-row lg:items-center lg:gap-8 lg:pr-[39px]",
    meta && "md:max-lg:grid md:max-lg:grid-cols-[minmax(0,20rem)_1fr] md:max-lg:gap-x-6",
    // the lit edge shows only where the border has a width; a card keeps no hover rules
    card && "lit-border max-md:border max-md:p-5 max-md:before:hidden max-md:after:hidden",
    className,
  );
  if (!href) return <div className={classes}>{body}</div>;
  const lit = cn(classes, "row-lit outline-none [--row-gap:0px] focus-visible:outline-1 focus-visible:outline-text-primary");
  if (!/^https?:\/\//.test(href))
    return (
      <Link href={href} className={lit}>
        {body}
      </Link>
    );
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={lit}>
      {body}
    </a>
  );
}
