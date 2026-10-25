import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { type Resource, ResourceRow } from "@/components/sections/ResourceRow";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { browser, direct, indirect } from "@/data/access";
import { cn } from "@/utils/cn";

/*
 * "Section / Resource list" rows: lines between rows only; the description as a label line.
 * At 390 (#55) the access points are cards, 16 apart: at 342 the row's columns stack and
 * nothing holds the hierarchy up. The 1440 rows stay rows.
 */
function Rows({ rows, label }: { rows: Resource[]; label: string }) {
  return (
    <ul className="mt-12 divide-y divide-line-default max-md:mt-8 max-md:flex max-md:flex-col max-md:gap-4 max-md:divide-y-0" aria-label={label}>
      {rows.map((row) => (
        <li key={row.name}>
          <ResourceRow resource={row} meta card className="lg:pr-0" />
        </li>
      ))}
    </ul>
  );
}

/*
 * Direct access (Figma "Section / Resource list", 7940:5320): the header beside the
 * right-column note (2px rule; its Run a Node link rests at text/secondary, underlined,
 * and raises to text/primary on hover, keeping the underline), then the client rows.
 * "Let your browser run the client" is a subhead inside this section, not a section of its
 * own (implementation note): browser clients are a kind of direct access.
 *
 * At 390 (#55) the note moves below the cards: it names Swarm Desktop, which above them the
 * reader had not met yet. Sections run 56 above and below, the cards 32 under the intro.
 * At 768 (ACCESS · 768 8119:11300; Andrea, #66) the tablet layout, not the phone's: the heading
 * across the column, the intro (360) beside the note, 24 apart, and the rows as rows.
 */
export function Direct() {
  const { note } = direct;
  return (
    <section id={direct.id} className="scroll-mt-9" aria-labelledby={`${direct.id}-title`}>
      <Container className="pt-20 max-md:flex max-md:flex-col max-md:pb-14">
        <div className="flex flex-col gap-10 max-md:contents md:max-lg:grid md:max-lg:grid-cols-[22.5rem_1fr] md:max-lg:gap-x-6 md:max-lg:gap-y-0 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="md:max-lg:contents lg:w-[656px]">
            <SectionHeading id={`${direct.id}-title`} label={direct.label} title={direct.title} className="md:max-lg:col-span-2" />
            <p className="type-body mt-3 max-w-[600px] text-text-secondary md:max-lg:mt-6">{direct.text}</p>
          </div>
          <aside className="border-l-2 border-green-name px-4 max-md:order-1 max-md:mt-8 max-md:border-l max-md:pl-[15px] md:max-lg:mt-6 md:max-lg:self-start md:max-lg:border-l md:max-lg:pl-[15px] lg:w-[440px] lg:shrink-0">
            <p className="type-caption text-text-muted uppercase">{note.label}</p>
            <p className="type-body-small mt-2 text-text-secondary">
              {note.before}
              <Link href={note.link.href} className="underline underline-offset-2 transition-colors hover:text-text-primary">
                {note.link.label}
              </Link>
              {note.after}
            </p>
          </aside>
        </div>
        <Rows rows={direct.rows} label="Clients you install" />
      </Container>
      <Container className="pt-16 pb-20">
        <h3 className="type-h3 text-text-primary">{browser.title}</h3>
        <p className="type-body mt-3 max-w-[600px] text-text-secondary">{browser.text}</p>
        <Rows rows={browser.rows} label="Clients in the browser" />
      </Container>
    </section>
  );
}

/* Indirect access: on-ramps run by a service. */
export function Indirect({ className }: { className?: string }) {
  return (
    <section id={indirect.id} className={cn("scroll-mt-9", className)} aria-labelledby={`${indirect.id}-title`}>
      <Container className="py-20">
        <SectionHeading id={`${indirect.id}-title`} label={indirect.label} title={indirect.title} />
        <p className="type-body mt-3 max-w-[600px] text-text-secondary">{indirect.text}</p>
        <Rows rows={indirect.rows} label="On-ramps" />
      </Container>
    </section>
  );
}
