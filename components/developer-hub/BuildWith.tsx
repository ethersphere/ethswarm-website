import { Fragment, useRef, useState } from "react";
import { ExternalLinkIcon, GitHubIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { buildWith, type CatalogCategory, type CatalogItem } from "@/data/developer-hub";
import { cn } from "@/utils/cn";

/*
 * "Catalog link" (7819:17192), Kind=Open or Code: one component, each link lighting on its
 * own hover (the label white and heavier, the open mark a lighter orange at 1.5, the GitHub
 * glyph white), not with its row. Figma takes the hover label to Bold; only 400–500 are
 * self-hosted, so it is Medium here. A 40px hit area, cancelled by margins. Without a
 * destination yet the label is plain muted text with no mark.
 */
function CatalogLink({ kind, href }: { kind: "Open" | "Code"; href?: string }) {
  if (!href) return <span className="type-caption text-text-muted">{kind}</span>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group type-caption -my-3 inline-flex items-center gap-1.5 py-3 text-text-secondary transition-colors outline-none hover:font-medium hover:text-text-primary focus-visible:outline-1 focus-visible:outline-text-primary"
    >
      {kind}
      {kind === "Open" ? (
        <ExternalLinkIcon className="size-4 shrink-0 text-accent-default group-hover:text-accent-hover group-hover:[stroke-width:1.5]" />
      ) : (
        <GitHubIcon className="size-4 shrink-0 text-text-secondary group-hover:text-text-primary" />
      )}
    </a>
  );
}

function Links({ item, className }: { item: CatalogItem; className?: string }) {
  return (
    <div className={cn("flex shrink-0 items-center gap-6", className)}>
      <CatalogLink kind="Open" href={item.open} />
      {!item.noCode && <CatalogLink kind="Code" href={item.code} />}
    </div>
  );
}

const Status = ({ status }: { status?: string }) => (status ? <p className="type-label shrink-0 text-text-muted">{status}</p> : null);

/*
 * "Catalog card" (7819:17217). dApps: Boxed=No, the quiet surface with a plain rule along
 * the top under the lit hairlines, and no card hover (a card holding two links cannot be the
 * click target). Clients: Boxed=Yes, the surface, which takes the hover surface on hover.
 */
function Card({ item, boxed }: { item: CatalogItem; boxed?: boolean }) {
  return (
    <li
      className={cn(
        "quiet-edges flex flex-col p-5 pb-4",
        boxed
          ? "bg-bg-surface transition-colors [--quiet-edge:75.5%] hover:bg-bg-surface-hover"
          : "bg-bg-surface-quiet shadow-[inset_0_1px_0_var(--color-line-default)] max-md:shadow-none max-md:[--quiet-edge:100%]",
        boxed && item.span === 2 && "lg:col-span-2",
        boxed && item.span === 4 && "lg:col-span-4",
      )}
    >
      {/* At 390 the status sits on the title's top line, as drawn (8079:8777). */}
      <div className={cn("flex items-center justify-between max-md:items-start md:max-lg:items-baseline", boxed ? "gap-2" : "gap-4")}>
        <h4 className="type-h3 min-w-0 text-text-primary">{item.name}</h4>
        <Status status={item.status} />
      </div>
      {item.text && <p className={cn("type-body-small mt-4 text-text-secondary", item.span === 4 && "max-w-[600px]")}>{item.text}</p>}
      <Links item={item} className="mt-auto pt-4" />
    </li>
  );
}

/*
 * "Catalog row" (7819:18309): the name (with its maturity under it on Libraries) in a 220
 * column, 72 to the description, the two links flush right. Rules between rows; on hover the
 * rules above and below light (.row-lit).
 */
function Row({ item, last }: { item: CatalogItem; last: boolean }) {
  return (
    <li className={cn(!last && "border-b border-line-default")}>
      <div className="row-lit flex flex-col gap-3 py-4 [--row-gap:0px] md:flex-row md:gap-[72px]">
        <div className="md:w-[220px] md:shrink-0">
          <h4 className="type-h3 text-text-primary">{item.name}</h4>
          {item.status && <p className="type-label mt-1.5 text-text-muted">{item.status}</p>}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-10">
          {item.text ? <p className="type-body-small max-w-[600px] text-text-secondary">{item.text}</p> : <span />}
          <Links item={item} />
        </div>
      </div>
    </li>
  );
}

function Rows({ items }: { items: CatalogItem[] }) {
  // Tools runs under group headings (Monitoring, Contracts, …); the rule after every row but the last.
  const out: React.ReactNode[] = [];
  items.forEach((item, i) => {
    if (item.group && item.group !== items[i - 1]?.group)
      out.push(
        <li key={`h-${item.group}`} className={cn("pb-3 max-md:hidden", i === 0 ? "pt-4" : "pt-12")}>
          <h4 className="type-label text-text-muted">{item.group}</h4>
        </li>,
      );
    out.push(<Row key={item.name} item={item} last={i === items.length - 1} />);
  });
  return <ul>{out}</ul>;
}

/*
 * "Category tab" (7639:4996) as the band uses it: a fixed 104 tab whose connector rule
 * fills it, so the active tab's dot ends at the tab's own right edge, 24 clear of the next
 * label (implementation note). Plain at rest, lit on hover, lit with the dot when active.
 */
function Tab({ category, active, onSelect, tabRef }: { category: CatalogCategory; active: boolean; onSelect: () => void; tabRef: (el: HTMLButtonElement | null) => void }) {
  return (
    <button
      ref={tabRef}
      type="button"
      role="tab"
      id={`catalog-tab-${category.id}`}
      aria-selected={active}
      aria-controls={`catalog-${category.id}`}
      tabIndex={active ? 0 : -1}
      onClick={onSelect}
      className="group -my-3 flex w-[104px] shrink-0 cursor-pointer items-center gap-2 py-3 outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary max-lg:w-auto"
    >
      <span className={cn("type-label whitespace-nowrap transition-colors", active ? "text-text-primary" : "text-text-secondary group-hover:text-text-primary max-md:font-normal")}>{category.tab}</span>
      <span aria-hidden="true" className="flex flex-1 items-center max-md:hidden md:max-lg:w-11 md:max-lg:flex-none">
        <span className={cn("h-px flex-1", active ? "tab-rule-lit" : "bg-line-default group-hover:tab-rule-lit")} />
        {active && <span className="size-[7px] shrink-0 rounded-full bg-light-glint" />}
      </span>
    </button>
  );
}

/*
 * "Filter" (7348:3637) chips. Independent toggles, several at once; "All" is exclusive: it
 * clears the others, and any other chip turns it off (implementation note). Selected: the
 * surface with the light-edge outline; at rest the default line.
 */
function Chip({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "type-caption inline-flex h-6 cursor-pointer items-center border px-[7px] whitespace-nowrap transition-colors outline-none focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-text-primary",
        on ? "border-light-edge bg-bg-surface text-text-primary" : "border-line-default text-text-secondary hover:border-bg-page hover:bg-bg-surface",
      )}
    >
      {label}
    </button>
  );
}

/* The filter row: in the band from 1024; under it below that: its own row 16 under the band at 768
   (8119:10996; Andrea, #66), the caption over the chips, 12 apart, at 390 (#49). */
function Filters({ category, chosen, onAll, onToggle, className }: { category: CatalogCategory; chosen: string[]; onAll: () => void; onToggle: (chip: string) => void; className?: string }) {
  if (!category.filter) return null;
  return (
    <div
      className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 max-md:flex-col max-md:items-start max-md:gap-y-3 lg:pr-6 xl:flex-nowrap", className)}
      role="group"
      aria-label={category.filter.caption.replace(/:$/, "")}
    >
      <p className="type-caption text-text-muted uppercase">{category.filter.caption}</p>
      <div className="flex flex-wrap gap-1 max-md:gap-3">
        <Chip label="All" on={chosen.length === 0} onClick={onAll} />
        {category.filter.chips.map((chip) => (
          <Chip key={chip} label={chip} on={chosen.includes(chip)} onClick={() => onToggle(chip)} />
        ))}
      </div>
    </div>
  );
}

function matches(item: CatalogItem, category: CatalogCategory, picked: string[]) {
  if (!category.filter || picked.length === 0) return true;
  const value = category.filter.by === "status" ? item.status : item.group;
  return value !== undefined && picked.includes(value);
}

/*
 * "Build with" (Figma 7802:7023; "Build with / section", 7819:17285): a filtered catalog.
 * The five categories are one control: choosing one replaces everything under the band
 * (its title and summary, its own filter row at the right of the band, and its catalog:
 * cards for dApps, lists for Tools, Libraries and APIs, a grid for Clients). The band holds
 * under the menu while the section scrolls (implementation note). Without JavaScript every
 * category is shown, one under the other, and the band is hidden.
 */
export function BuildWith() {
  const { categories } = buildWith;
  const [current, setCurrent] = useState(0);
  const [picked, setPicked] = useState<Record<string, string[]>>({});
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const category = categories[current];
  const chosen = picked[category.id] ?? [];

  const go = (index: number) => {
    setCurrent(index);
    // A shorter catalog can leave the reader below the section: bring the band back into view.
    const top = root.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) root.current?.scrollIntoView({ block: "start" });
  };
  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (current + step + categories.length) % categories.length;
    go(next);
    tabs.current[next]?.focus();
  };
  const toggle = (chip: string) =>
    setPicked((all) => {
      const now = all[category.id] ?? [];
      return { ...all, [category.id]: now.includes(chip) ? now.filter((c) => c !== chip) : [...now, chip] };
    });

  return (
    <section id={buildWith.id} className="relative scroll-mt-9 overflow-x-clip pt-20 pb-20" aria-labelledby="build-with-title">
      {/* The band artwork (7802:7109, mirrored as in the frame) over the column, down to the band. */}
      <div aria-hidden="true" className="art-devhub-band pointer-events-none absolute top-0 left-1/2 hidden h-[336px] w-[1160px] -translate-x-1/2 bg-cover bg-right bg-no-repeat lg:block" />
      {/* At 768 its own crop (8119:10996): 619 × 180 behind the intro, ending on the column's edge. */}
      <div aria-hidden="true" className="art-devhub-band-768 pointer-events-none absolute top-[136px] right-gutter hidden h-[180px] w-[619px] bg-size-[100%_100%] bg-no-repeat md:max-lg:block" />
      {/* The frame's tapering stroke on the column edge (x 1300), from 101 above the section, 582 tall. */}
      <div aria-hidden="true" className="vertical-rule pointer-events-none absolute top-[-101px] left-[calc(50%+580px)] z-10 hidden h-[582px] rotate-180 xl:block" />

      <Container className="relative">
        <SectionHeading id="build-with-title" label={buildWith.label} title={buildWith.title} />
        <p className="type-body mt-8 max-w-[580px] text-text-secondary">{buildWith.text}</p>

        <div ref={root} className="catalog mt-12 scroll-mt-9">
          <noscript>
            <style>{".catalog [role=tabpanel]{display:block!important}.catalog .catalog-band{display:none}"}</style>
          </noscript>
          {/* The band holds under the menu while the section scrolls (Andrea, #49: Tools is 21 rows).
              At 390 it is one line: the categories with a middle dot between them and a chevron to
              the next, the filters moved out of it to sit below (8079:9071). */}
          <div className="catalog-band sticky top-11 z-20 -mx-gutter bg-bg-page px-gutter lg:top-9 xl:mx-0 xl:px-0">
            <div aria-hidden="true" className="tapering-rule" />
            <div className="relative flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-5 xl:flex-nowrap">
              <div
                role="tablist"
                aria-label="Catalog categories"
                onKeyDown={onKeyDown}
                className="flex flex-wrap gap-x-6 gap-y-3 max-md:w-full max-md:flex-nowrap max-md:gap-x-[18px] max-md:overflow-x-auto max-md:scrollbar-none max-md:pr-[60px]"
              >
                {categories.map((c, i) => (
                  <Fragment key={c.id}>
                    {i > 0 && (
                      <span aria-hidden="true" className="type-label text-text-secondary md:hidden">
                        ·
                      </span>
                    )}
                    <Tab
                      category={c}
                      active={i === current}
                      onSelect={() => go(i)}
                      tabRef={(el) => {
                        tabs.current[i] = el;
                      }}
                    />
                  </Fragment>
                ))}
              </div>
              <button
                type="button"
                aria-label="Next category"
                onClick={() => go((current + 1) % categories.length)}
                className="absolute top-1/2 right-0 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-end text-text-secondary hover:text-text-primary md:hidden"
              >
                <span className="bg-bg-page py-1 pl-2">
                  <svg viewBox="0 0 8.5 17" fill="none" stroke="currentColor" aria-hidden="true" className="h-4 w-2">
                    <path d="M.5.5 8 8.5.5 16.5" />
                  </svg>
                </span>
              </button>
              {category.filter && <Filters category={category} chosen={chosen} onAll={() => setPicked((all) => ({ ...all, [category.id]: [] }))} onToggle={toggle} className="max-lg:hidden" />}
            </div>
            <div aria-hidden="true" className="tapering-rule" />
          </div>
          {category.filter && <Filters category={category} chosen={chosen} onAll={() => setPicked((all) => ({ ...all, [category.id]: [] }))} onToggle={toggle} className="mt-8 md:max-lg:mt-4 lg:hidden" />}

          {categories.map((c, i) => {
            const items = c.items.filter((item) => matches(item, c, picked[c.id] ?? []));
            return (
              <div key={c.id} role="tabpanel" id={`catalog-${c.id}`} aria-labelledby={`catalog-tab-${c.id}`} className={cn("pt-12", c.filter ? "max-md:pt-7" : "max-md:pt-8", i === current ? "panel-in block" : "hidden")}>
                {/* A heading over a set of items leads at 24 where the items sit at 16 (#49); 20 at desktop. At 390 it
                    sits 28 under the maturity chips (the frame's row is 20 tall, its chips 24). */}
                <h3 className="type-h3 text-text-primary max-md:type-h2">{c.title}</h3>
                <p className="type-body mt-3 text-text-secondary">{c.text}</p>
                <div className="mt-12 max-md:mt-8">
                  {c.layout === "rows" ? (
                    <Rows items={items} />
                  ) : (
                    <ul className={cn("grid gap-5 max-md:gap-8", c.layout === "cards" ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-4")}>
                      {items.map((item) => (
                        <Card key={item.name} item={item} boxed={c.layout === "grid"} />
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
