import { useEffect, type ReactNode } from "react";
import { DiscordIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { InfoCard } from "@/components/sections/InfoCard";
import { Pill } from "@/components/sections/Pill";
import { TextLink } from "@/components/sections/TextLink";
import { FieldNotes } from "@/components/sections/FieldNotes";
import { personas, whatBringsYou, type PathCard } from "@/data/run-a-node";
import { cn } from "@/utils/cn";

/*
 * A route card inside a branch. The recommended one (`lead`) has no border: two lit
 * hairlines along its top and right edge (.quiet-edges); the alternatives sit in a
 * line/default border. Developer Hub, the route that stays on this site, is on
 * bg/surface-green.
 */
function Route({ card, lead, green, eyebrowTone = "muted" }: { card: PathCard; lead?: boolean; green?: boolean; eyebrowTone?: "muted" | "secondary" }) {
  return (
    <div className={cn("flex flex-col px-8 pt-6 pb-4", green ? "bg-bg-surface-green" : "bg-bg-surface-quiet", lead ? "quiet-edges" : "border border-line-default")}>
      {card.eyebrow && (
        <p className={cn("type-label mb-3 flex flex-wrap items-center gap-2", eyebrowTone === "muted" ? "text-text-muted" : "text-text-secondary")}>
          {card.eyebrow.map((part, i) => (
            <span key={part} className="contents">
              {i > 0 && <span aria-hidden="true" className="size-[3px] rounded-full bg-text-muted" />}
              <span>{part}</span>
            </span>
          ))}
        </p>
      )}
      <h4 className="type-h3 text-text-primary">{card.title}</h4>
      <p className="type-body-small mt-4 text-text-secondary">{card.text}</p>
      {card.specs && (
        <div className="mt-6">
          <p className="type-label text-text-muted">{card.specs.label}</p>
          <dl className="type-caption mt-4 divide-y divide-line-default">
            {card.specs.rows.map(([key, value]) => (
              <div key={key} className="flex gap-4 py-1">
                <dt className="w-[140px] shrink-0 text-text-muted">{key}</dt>
                <dd className="text-text-secondary">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <div className="mt-auto pt-6">
        <TextLink label={card.link.label} href={card.link.href} kind={card.link.kind} />
      </div>
    </div>
  );
}

function Routes({ cards, green, eyebrowTone }: { cards: PathCard[]; green?: boolean; eyebrowTone?: "muted" | "secondary" }) {
  return (
    <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-16">
      {cards.map((card, i) => (
        <Route key={card.title + i} card={card} lead={i === 0} green={green && i === 0} eyebrowTone={i === 0 ? eyebrowTone : "muted"} />
      ))}
    </div>
  );
}

/** A branch's heading and the persona's own words. */
function Lede({ title, voice, className }: { title: string; voice: string; className?: string }) {
  return (
    <div className={className}>
      <h3 className="type-h2 text-text-primary">{title}</h3>
      <p className="type-voice-line mt-4 text-text-secondary">{voice}</p>
    </div>
  );
}

/** A note beside the copy: a green rule at its left. */
function Aside({ children, className }: { children: ReactNode; className?: string }) {
  return <aside className={cn("border-l border-green-name px-4", className)}>{children}</aside>;
}

function Hobbyist() {
  const p = personas.hobbyist;
  return (
    <>
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <Lede title={p.title} voice={p.voice} />
          <p className="type-body mt-12 text-text-secondary">{p.text}</p>
        </div>
        <Aside className="self-start">
          <p className="type-caption text-text-muted uppercase">{p.note.label}</p>
          <p className="type-body-small mt-2 text-text-secondary">{p.note.text}</p>
        </Aside>
      </div>
      <Routes cards={p.paths} />
    </>
  );
}

function Operator() {
  const p = personas.operator;
  return (
    <>
      <Lede title={p.title} voice={p.voice} className="md:max-w-[34.25rem]" />
      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
        <div className="type-body space-y-4 text-text-secondary">
          {p.text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Aside className="self-start">
          <p className="type-label text-text-muted">{p.profile.label}</p>
          <dl className="type-body-small mt-4 space-y-2 text-text-secondary">
            {p.profile.rows.map(([key, value]) => (
              <div key={key} className="flex gap-4">
                {/* Bold in Figma; Geist is self-hosted at 400–500 only. */}
                <dt className="w-[140px] shrink-0 font-medium">{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Aside>
      </div>

      <h4 className="type-h3 mt-12 text-text-primary">{p.tooling.title}</h4>
      <div className="mt-4 grid gap-8 md:grid-cols-2 md:gap-16">
        <p className="type-body text-text-secondary">{p.tooling.text}</p>
        {/* No left rule and no side padding: the Discord mark carries the block (#24). */}
        <div className="flex flex-col gap-2">
          <p className="type-label flex items-center gap-3 text-text-muted">
            <DiscordIcon className="size-8 shrink-0 text-text-primary" />
            {p.tooling.knowledge.label}
          </p>
          <p className="type-body-small text-text-secondary">{p.tooling.knowledge.text}</p>
          <div className="mt-auto pt-2">
            <TextLink label={p.tooling.knowledge.link.label} href={p.tooling.knowledge.link.href} kind={p.tooling.knowledge.link.kind} />
          </div>
        </div>
      </div>

      <h4 className="type-h3 mt-12 text-text-primary">{p.start.title}</h4>
      <p className="type-body mt-4 max-w-[37.5rem] text-text-secondary">{p.start.text}</p>

      <InfoCard className="mt-12 scroll-mt-28 p-6 sm:p-8">
        <div id={p.reference.id} className="scroll-mt-28">
          <div className="flex flex-wrap items-center justify-between gap-2 py-4 text-text-secondary">
            <h4 className="type-label">{p.reference.label}</h4>
            <p className="type-caption">{p.reference.by}</p>
          </div>
          <dl className="flex flex-col gap-4 py-8">
            {p.reference.rows.map(([key, value, note], i) => (
              <div key={key} className="contents">
                {i > 0 && <div aria-hidden="true" className="tapering-rule" />}
                <div className="flex flex-col gap-2 md:flex-row md:gap-4">
                  <dt className="type-caption w-[140px] shrink-0 text-text-secondary">{key}</dt>
                  <dd className="flex min-w-0 flex-1 flex-col gap-2 lg:flex-row lg:gap-6">
                    <span className="type-body-small text-text-secondary lg:w-[460px] lg:shrink-0">{value}</span>
                    <span className="type-caption text-text-muted">{note}</span>
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </InfoCard>

      <h4 className="type-h3 mt-12 text-text-primary">{p.operational.title}</h4>
      <ol className="mt-4 grid gap-x-16 gap-y-4 md:grid-cols-2">
        {p.operational.items.map((item, i) => (
          <li key={item.title} className="py-4">
            <div className="border-l border-line-strong px-4">
              <p className="type-label text-[1.875rem]! leading-9! text-text-muted max-md:text-[1.5rem]! max-md:leading-[1.875rem]!">{String(i + 1).padStart(2, "0")}</p>
              <h5 className="type-h3 mt-3 text-text-primary">{item.title}</h5>
              <p className="type-body mt-3 text-text-secondary">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <Routes cards={p.paths} eyebrowTone="secondary" />
    </>
  );
}

function Supporter() {
  const p = personas.supporter;
  return (
    <>
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <Lede title={p.title} voice={p.voice} />
          <div className="type-body mt-12 space-y-4 text-text-secondary">
            {p.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <Aside className="self-start">
          <p className="type-body-small text-text-secondary">{p.aside}</p>
        </Aside>
      </div>
      <Routes cards={p.paths} />
    </>
  );
}

function Builder() {
  const p = personas.builder;
  return (
    <>
      <div className="md:w-1/2 md:pr-8">
        <Lede title={p.title} voice={p.voice} />
        <p className="type-body mt-12 text-text-secondary">{p.text}</p>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-16">
        {p.paths.map((card, i) => (
          <Route key={card.title} card={card} lead={i === 0} green={i === 0} eyebrowTone={i === 0 ? "secondary" : "muted"} />
        ))}
      </div>
    </>
  );
}

const branches = [
  { key: "hobbyist", persona: personas.hobbyist, body: Hobbyist, gap: "pt-8" },
  { key: "operator", persona: personas.operator, body: Operator, gap: "pt-10" },
  { key: "supporter", persona: personas.supporter, body: Supporter, gap: "pt-10" },
  { key: "builder", persona: personas.builder, body: Builder, gap: "pt-10" },
] as const;

/*
 * Opens the branch that holds the address's #fragment ("See the reference setup" in the
 * hero points into the professional operator's branch), on load and on every in-page jump.
 */
function useOpenTarget() {
  useEffect(() => {
    const open = () => {
      const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!target) return;
      let closed = false;
      for (let el = target.parentElement; el; el = el.parentElement) {
        if (el instanceof HTMLDetailsElement && !el.open) {
          el.open = true;
          closed = true;
        }
      }
      if (closed) target.scrollIntoView();
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
}

/*
 * "What brings you here" (Figma 7802:6973 closed, 7802:7278 open): the persona chooser.
 * Four rows, each opening its branch in place (native <details>, so it works without
 * JavaScript); more than one can be open, as on the Open state frame. Hovering a closed
 * row lights a rule above and below it (.row-lit), takes the chevron from text/secondary
 * to text/primary at stroke 1 to 2, and the eyebrow from text/muted to text/primary. The
 * row title does not change weight (implementation note: a heavier weight wraps it).
 */
export function Personas() {
  useOpenTarget();
  return (
    <section id={whatBringsYou.id} className="relative scroll-mt-9 overflow-x-clip" aria-labelledby="what-brings-you-here-title">
      <div aria-hidden="true" className="art-run-band pointer-events-none absolute top-px left-1/2 hidden h-[248px] w-[1160px] -translate-x-1/2 bg-cover bg-center bg-no-repeat xl:block" />
      <Container className="relative py-20">
        {/* The frame's vertical stroke on the column's right edge, as the frame renders it
            (its gradient runs at an angle, so the stored stops don't describe it): faint
            beside the dot field, brightest along the rows, gone 48px above the foot. */}
        <div aria-hidden="true" className="persona-edge pointer-events-none absolute top-0 left-full hidden h-[648px] w-px xl:block" />
        {/* At 390 (8090:10425) the stroke runs down the column's right edge from 30 above the section. */}
        <div aria-hidden="true" className="persona-edge-390 pointer-events-none absolute -top-[30px] right-[23px] h-[1020px] w-px md:hidden" />
        <div className="max-w-[35.625rem]">
          <h2 id="what-brings-you-here-title" className="type-h1 text-text-primary">
            {whatBringsYou.title}
          </h2>
          <p className="type-body mt-3 text-text-secondary">{whatBringsYou.text}</p>
        </div>
        <div className="relative mt-12">
          {/* At 390 a strip of the dot field sits on the list's top rule (8090:10672). */}
          <div aria-hidden="true" className="art-run-personas-390 pointer-events-none absolute inset-x-0 bottom-full -z-10 h-[73px] bg-cover bg-no-repeat md:hidden" />
          {branches.map(({ key, persona, body: Body, gap }) => (
            <details key={key} id={`for-${key}`} className="group border-t border-line-default">
              <summary className="group/row row-lit flex cursor-pointer list-none flex-col gap-4 pt-6 pr-4 pb-[23px] outline-none [--row-gap:0px] focus-visible:outline-1 focus-visible:outline-text-primary md:flex-row md:items-center md:justify-between [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-4">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true" className="size-4 shrink-0 rotate-90 text-text-secondary transition-[color,stroke-width] group-open:-rotate-90 group-hover/row:stroke-2 group-hover/row:text-text-primary">
                    <path d="M6 3.5 10.5 8 6 12.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>
                    <span className="type-body block text-text-primary">{persona.question}</span>
                    <span className="type-label block text-text-muted transition-colors group-hover/row:text-text-primary">{persona.eyebrow}</span>
                  </span>
                </span>
                {"chips" in persona && (
                  <span className="flex flex-wrap gap-2 pl-8 md:pl-0">
                    {persona.chips.map((chip) => (
                      <Pill key={chip}>{chip}</Pill>
                    ))}
                  </span>
                )}
              </summary>
              <div className={cn(gap, key === "builder" && "pb-6")}>
                <div className="py-8">
                  <Body />
                </div>
                {"notes" in persona && <FieldNotes notes={persona.notes} id={`field-notes-${key}`} />}
              </div>
            </details>
          ))}
          {/* At 390 the top rule is the plain row rule, as drawn. */}
          <div aria-hidden="true" className="tapering-rule absolute inset-x-0 top-0 max-md:hidden" />
        </div>
      </Container>
    </section>
  );
}
