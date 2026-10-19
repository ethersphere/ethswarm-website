import Link from "@/components/Link";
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

function Chevron() {
  return (
    <svg viewBox="0 0 8.5 17" fill="none" stroke="currentColor" aria-hidden="true" className="h-[17px] w-[8.5px] shrink-0 text-accent-default">
      <path d="M.5.5 8 8.5.5 16.5" />
    </svg>
  );
}

/*
 * A list of projects as rows, used for "Rebuilding the client" (Figma 7523:2852) and
 * "What's about to ship" (7523:2950). The whole row is the link, not a label inside it;
 * a row without a destination yet is plain text. `spacious` is the second list's rhythm.
 * A linked row lights its rules on hover (.row-lit), exactly over the dividers.
 */
export function Rows({ id, label, title, rows, spacious, className }: { id: string; label: string; title: string; rows: Row[]; spacious?: boolean; className?: string }) {
  return (
    <section className="border-t border-line-read" aria-labelledby={id}>
      <Container className={cn("py-20", className)}>
        <SectionHeading id={id} label={label} title={title} />
        <ul className="mt-12 divide-y divide-line-read">
          {rows.map((row) => {
            const body = (
              <>
                <div className="lg:w-[220px] lg:shrink-0">
                  <h3 className="type-h3 text-text-primary">{row.name}</h3>
                  <p className="type-label text-text-secondary">{row.by}</p>
                </div>
                <div className={cn("flex min-w-0 flex-col lg:w-[640px] lg:shrink-0", spacious ? "gap-3" : "gap-1")}>
                  <p className="type-body-small text-text-secondary">{row.text}</p>
                  <p className="flex items-center gap-4">
                    {row.date && <span className="type-caption text-text-muted uppercase">{row.date}</span>}
                    <span className={cn("type-label", statusTone[row.status.tone])}>{row.status.label}</span>
                  </p>
                </div>
                {row.href && row.destination && (
                  <p className="type-caption flex items-center gap-3 text-text-muted uppercase lg:ml-auto lg:self-center">
                    {row.destination}
                    <Chevron />
                  </p>
                )}
              </>
            );
            const classes = cn("flex flex-col gap-3 lg:flex-row lg:items-start lg:gap-8", spacious ? "pt-6 pb-[23px]" : "pt-4 pb-[15px]");
            // The lit rules sit on the rest-state rules, not outside them (Andrea, 19 Oct): the row's
            // padding is inside the link, so they go at its edges.
            const lit = "row-lit outline-none [--row-gap:0px] after:bottom-[-1px]";
            return (
              <li key={row.name} className="first:*:pt-0 last:*:pb-0">
                {!row.href ? (
                  <div className={classes}>{body}</div>
                ) : /^https:\/\//.test(row.href) ? (
                  <a href={row.href} target="_blank" rel="noopener noreferrer" className={cn(classes, lit)}>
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
