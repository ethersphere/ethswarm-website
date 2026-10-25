import Link from "@/components/Link";
import { ExternalLinkIcon, GitHubIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import type { Row, Status } from "@/data/collaborations";
import { cn } from "@/utils/cn";

/** A status is a label, not a pill: brightness is the only carrier (sticker sheet, "Status"). */
const statusTone: Record<Status["tone"], string> = {
  early: "text-text-muted",
  active: "text-text-secondary",
  done: "text-text-primary",
};

/*
 * The destination mark ("Client row" 7728:1854, "Horizon row" 7733:1928): GitHub for a
 * repo, the external mark for a site, a chevron for a page of ours. text/secondary like
 * its label, white and a heavier stroke on hover; no orange.
 */
function Mark({ href }: { href: string }) {
  if (/^https:\/\/github\.com\//.test(href))
    return <GitHubIcon className="size-4 shrink-0" />;
  if (/^https:\/\//.test(href))
    return (
      <ExternalLinkIcon className="size-4 shrink-0 group-hover:[stroke-width:1.5]" />
    );
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className="size-4 shrink-0 group-hover:[stroke-width:1.5]"
    >
      <path d="M5.2 2.4 10.8 8l-5.6 5.6" />
    </svg>
  );
}

/*
 * A list of projects as rows, used for "Rebuilding the client" (Figma 7523:2852) and
 * "What's about to ship" (7523:2950). The whole row is the link, not a label inside it;
 * a row without a destination yet is plain text. `spacious` is the second list's rhythm.
 * A linked row lights its rules on hover (.row-lit), exactly over the dividers.
 *
 * At 390 (8079:8090, #49) both lists share one rhythm: rows 24 above and below their rules
 * (48 apart), the text 8 under the name, the status on the line below it, the link 12 under them.
 *
 * "What's about to ship" (`spacious`; Andrea, #13 and #49, 25 Oct) has no dates: in a list of what
 * is about to ship a past date beside a status reads as a contradiction. The maker is an eyebrow
 * over the project name and the status sits under it, 8 apart; the link sits at the top of the
 * row, level with the eyebrow. Below 1024 it stacks, the link 24 under the summary.
 */
export function Rows({
  id,
  label,
  title,
  rows,
  spacious,
  className,
}: {
  id: string;
  label: string;
  title: string;
  rows: Row[];
  spacious?: boolean;
  className?: string;
}) {
  return (
    <section className="border-t border-line-read" aria-labelledby={id}>
      <Container className={cn("py-20", className)}>
        <SectionHeading id={id} label={label} title={title} />
        <ul className="mt-12 divide-y divide-line-read">
          {rows.map((row) => {
            const link = row.destination && (
              <p
                className={cn(
                  "type-link flex items-center gap-1.5 text-text-secondary transition-colors group-hover:font-medium group-hover:text-text-primary lg:ml-auto",
                  spacious
                    ? "max-lg:mt-6 lg:self-start"
                    : "max-md:mt-3 lg:self-center",
                )}
              >
                {row.destination}
                {/* No destination yet: plain text, no mark, held where the mark-led labels end. */}
                {row.href ? (
                  <Mark href={row.href} />
                ) : (
                  <span aria-hidden="true" className="size-4 shrink-0" />
                )}
              </p>
            );
            const status = (
              <p className={cn("type-label", statusTone[row.status.tone])}>
                {row.status.label}
              </p>
            );
            const body = spacious ? (
              <>
                <div className="flex flex-col gap-2 lg:w-[220px] lg:shrink-0">
                  <p className="type-label text-text-secondary">{row.by}</p>
                  <h3 className="type-h3 text-text-primary">{row.name}</h3>
                  {status}
                </div>
                <p className="type-body-small min-w-0 text-text-secondary max-lg:mt-2 lg:flex-1 xl:w-[640px] xl:flex-none">
                  {row.text}
                </p>
                {link}
              </>
            ) : (
              <>
                <div className="lg:w-[220px] lg:shrink-0">
                  <h3 className="type-h3 text-text-primary">{row.name}</h3>
                  <p className="type-label text-text-secondary">{row.by}</p>
                </div>
                <div className="flex min-w-0 flex-col gap-1 max-md:mt-2 max-md:gap-0 lg:flex-1 xl:w-[640px] xl:flex-none">
                  <p className="type-body-small text-text-secondary">
                    {row.text}
                  </p>
                  {status}
                </div>
                {link}
              </>
            );
            const classes = cn(
              "flex flex-col lg:flex-row lg:items-start lg:gap-8",
              spacious
                ? "pt-6 pb-[23px]"
                : "gap-3 max-md:gap-0 max-md:pt-6 max-md:pb-[23px] pt-4 pb-[15px]",
            );
            // The lit rules sit on the rest-state rules, not outside them (Andrea, 19 Oct): the row's
            // padding is inside the link, so they go at its edges.
            const lit =
              "group row-lit outline-none [--row-gap:0px] after:bottom-[-1px]";
            return (
              <li key={row.name} className="first:*:pt-0 last:*:pb-0">
                {!row.href ? (
                  <div className={classes}>{body}</div>
                ) : /^https:\/\//.test(row.href) ? (
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(classes, lit)}
                  >
                    {body}
                  </a>
                ) : (
                  <Link href={row.href} className={cn(classes, lit)}>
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
