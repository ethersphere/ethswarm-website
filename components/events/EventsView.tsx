import Head from "next/head";
import { Fragment, useEffect, useState } from "react";
import { Filters } from "@/components/blog/Filters";
import { SectionHead } from "@/components/blog/PostRows";
import { CalendarPicker } from "@/components/events/CalendarPicker";
import { Cta } from "@/components/Cta";
import { Countdown } from "@/components/events/Countdown";
import { Hero } from "@/components/events/Hero";
import { Container } from "@/components/layout/Container";
import { sitePath } from "@/components/Link";
import { splitAt } from "@/lib/event-times";
import { EVENT_KINDS, type SwarmEvent } from "@/lib/events";
import { cn } from "@/utils/cn";

/** What each Events page gets at build time: its events (all, or one kind) and when it was built. */
export type EventsProps = { events: SwarmEvent[]; builtAt: number; active: string | null };

const FILTERS = [{ name: "All", href: "/events/", slug: null as string | null }, ...EVENT_KINDS.map((k) => ({ name: k.name, href: `/events/${k.slug}/`, slug: k.slug as string | null }))];

/** Past events shown before "Show all". */
const FIRST = 9;

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const month = (d: string) => MONTHS[Number(d.slice(5, 7)) - 1];
const day = (d: string) => d.slice(8, 10);
const longDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/**
 * An agenda or topic line with its lead words in the primary colour: "<strong>…</strong>" where
 * the source marks them, otherwise the words before the first " — " or ": " (the calls' lines).
 */
function Item({ text: raw }: { text: string }) {
  let text = raw;
  if (!text.includes("<strong>")) {
    const m = text.match(/^(.{2,60}?)( — |: )/);
    if (m) text = `<strong>${m[1]}${m[2] === ": " ? ":" : ""}</strong>${m[2] === ": " ? " " : " — "}${text.slice(m[0].length)}`;
  }
  return (
    <>
      {text.split(/(<strong>.*?<\/strong>)/).map((part, i) => {
        const lead = part.match(/^<strong>(.*?)<\/strong>$/);
        return lead ? (
          <strong key={i} className="font-medium text-paper-text-primary">
            {lead[1]}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}

/* The date block from the frame: month over day, in a box. */
function DateBadge({ date }: { date: string }) {
  return (
    <time dateTime={date} className="flex size-14 shrink-0 flex-col items-center justify-center self-start border border-paper-line-strong" aria-label={longDate(date)}>
      <span className="type-label text-paper-text-muted">{month(date)}</span>
      <span className="type-h3 text-paper-text-primary tabular-nums">{day(date)}</span>
    </time>
  );
}

/** The stream on Swarm leads (Gasper): the main way to watch, X and YouTube are copies of it. */
const SWARM = "Watch on Swarm";
const swarmFirst = (links: SwarmEvent["links"]) => [...links].sort((a, b) => Number(b.label === SWARM) - Number(a.label === SWARM));

function Links({ links }: Pick<SwarmEvent, "links">) {
  const cls = "type-link underline-offset-2 hover:text-paper-text-primary hover:underline";
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {swarmFirst(links).map((l) => (
        <a key={l.href + l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={cn(cls, l.label === SWARM ? "text-paper-text-primary" : "text-paper-text-secondary")}>
          {l.label} <span aria-hidden="true" className="text-accent-default">→</span>
        </a>
      ))}
    </div>
  );
}

/* The head of a card: date badge, host label, title, place and time. */
function Heading({ e, big }: { e: SwarmEvent; big?: boolean }) {
  return (
    <div className="flex gap-4">
      <DateBadge date={e.date} />
      <div className="min-w-0">
        <p className="type-label text-paper-text-muted">
          {e.host} · {e.kind}
        </p>
        <h3 className={cn("mt-1 text-paper-text-primary", big ? "type-h2" : "type-h3")}>{e.title}</h3>
        {big && e.subtitle && <p className="type-body-small mt-1 text-paper-text-secondary">{e.subtitle}</p>}
        <p className="type-label-value mt-2 text-paper-text-muted">
          {e.place.toUpperCase()} · {e.time}
          {e.level ? ` · ${e.level.toUpperCase()}` : ""}
        </p>
      </div>
    </div>
  );
}

/* "Community call" featured card (the frame's wide card): poster left, details right. */
/*
 * The links of an event still to come: Watch on Swarm as the main button beside Add to
 * Calendar, X and YouTube under it as "Watch on" (Gasper). Without a Swarm stream, plain links.
 */
/* `stacked`: in a narrow card the two buttons go full width, one above the other. */
function Actions({ e, className, stacked }: { e: SwarmEvent; className?: string; stacked?: boolean }) {
  const swarm = e.links.find((l) => l.label === SWARM);
  const others = e.links.filter((l) => l !== swarm);
  return (
    <div className={cn("flex flex-col items-start gap-4", className)}>
      {swarm ? (
        <>
          <div className={stacked ? "flex w-full flex-col gap-2" : "flex flex-wrap items-center gap-3"}>
            <Cta href={swarm.href} className={stacked ? "w-full" : undefined}>
              {SWARM}
            </Cta>
            {e.calendar && <CalendarPicker event={e.calendar} wide={stacked} />}
          </div>
          {others.length > 0 && (
            <p className="type-label-value flex flex-wrap items-center gap-x-3 gap-y-1 text-paper-text-muted">
              <span>Watch on</span>
              {others.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-block text-paper-text-secondary underline-offset-2 hover:text-paper-text-primary hover:underline">
                  {l.label.replace(/^Watch on /, "")} <span aria-hidden="true" className="text-accent-default">→</span>
                </a>
              ))}
            </p>
          )}
        </>
      ) : (
        <>
          <Links links={e.links} />
          {e.calendar && <CalendarPicker event={e.calendar} />}
        </>
      )}
    </div>
  );
}

function Featured({ e }: { e: SwarmEvent }) {
  return (
    <article className="grid border border-paper-line-strong bg-paper-surface lg:grid-cols-[1.4fr_1fr]">
      {/* The poster with the countdown under it (Gasper). */}
      <div className="flex flex-col">
        <img src={sitePath(e.image)} alt="" className="aspect-video w-full object-cover" />
        {e.calendar && (
          <div className="px-6 pt-6 sm:px-8 lg:pb-8">
            <Countdown start={e.calendar.start} end={e.calendar.end} />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <Heading e={e} big />
        {/* No "This month’s agenda:" over the list (Gasper); a stream without a list shows its description. */}
        {e.items.length === 0 && e.intro && <p className="type-body-small text-paper-text-secondary">{e.intro}</p>}
        <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-paper-text-muted">
          {e.items.map((it) => (
            <li key={it} className="type-body-small text-paper-text-secondary">
              <Item text={it} />
            </li>
          ))}
        </ul>
        <Actions e={e} className="mt-auto pt-2" />
      </div>
    </article>
  );
}

/* A past event in the grid: poster, then the head, the first lines of the agenda, the recordings. */
function Card({ e, upcoming }: { e: SwarmEvent; upcoming?: boolean }) {
  return (
    <article className="flex flex-col border border-paper-line-strong bg-paper-surface">
      <img src={sitePath(e.image)} alt="" loading="lazy" className="aspect-video w-full object-cover" />
      <div className="flex flex-1 flex-col gap-4 p-5">
        <Heading e={e} />
        {e.items.length === 0 && e.intro && <p className="type-body-small line-clamp-3 text-paper-text-secondary">{e.intro}</p>}
        <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-paper-text-muted">
          {e.items.slice(0, 3).map((it) => (
            <li key={it} className="type-body-small text-paper-text-secondary">
              <Item text={it} />
            </li>
          ))}
        </ul>
        {upcoming ? (
          <Actions e={e} className="mt-auto pt-1" stacked />
        ) : (
          (e.links.length > 0 || e.calendar) && (
            <div className="mt-auto flex flex-col items-start gap-4 pt-1">
              {e.links.length > 0 && <Links links={e.links} />}
              {e.calendar && <CalendarPicker event={e.calendar} />}
            </div>
          )
        )}
      </div>
    </article>
  );
}

/*
 * Events, from the lo-fi frame "events_wireframe" (4351:8419): the hero, then the next event,
 * the upcoming ones and the past ones on one page, in the order streamoverswarm uses. No hi-fi frame: the hero as the story pages' (an artwork of its own), the listing on
 * the paper surface like the Reading Room pages. The frame's conference cards (CryptoMondays, ETHPrague, …) are
 * placeholders with lorem ipsum and have no source: only Swarm's own calls and workshops are
 * listed (docs/missing-content.md).
 */
export function EventsView({ events: all, builtAt, active: built }: EventsProps) {
  // The filters switch in place, so the page keeps its scroll position (Gasper); the address
  // follows (/events/<kind>/), and Back goes to the previous filter. Each filter is also a
  // page of its own, which is what a link or a visit without JavaScript gets.
  const [active, setActive] = useState(built);
  useEffect(() => {
    // Our own history state (not Next's), so Next's router leaves Back and Forward to us.
    history.replaceState({ events: built }, "");
    const onPop = (e: PopStateEvent) => {
      if (e.state && "events" in e.state) setActive(e.state.events);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [built]);
  const choose = (filter: { href: string; slug: string | null }) => {
    if (filter.slug === active) return;
    setActive(filter.slug);
    history.pushState({ events: filter.slug }, "", new URL(sitePath(filter.href), document.baseURI).href);
  };
  const kind = EVENT_KINDS.find((k) => k.slug === active);
  const events = kind ? all.filter((e) => e.kind === kind.kind) : all;
  // Served as it stood when the site was built; in the browser the clock takes over, so an
  // event moves to Past events once it has ended and the next one is featured (checked every minute).
  const [now, setNow] = useState(builtAt);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const every = setInterval(tick, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, []);
  const { upcoming, past } = splitAt(events, now);
  return (
    <>
      <Head>
        <title>{kind ? `${kind.name} · Events · Swarm` : "Events · Swarm"}</title>
        <meta name="description" content="Monthly community calls, annual summit, conference appearances, workshops, and hackathons. Online and in person — all in one place." />
      </Head>
      <Hero />

      <div className="overflow-x-clip bg-paper-bg">
        {/* One page, as streamoverswarm.eth.limo (Gasper): the next event featured, then the
            ones after it, then the past ones. */}
        <Container className="flex flex-col gap-20 pt-14 pb-24">
          {/* As the blog's filters: All and one page per kind, so each works without JavaScript and can be linked to. */}
          <Filters active={active} filters={FILTERS} label="Kinds of events" onSelect={choose} />

          {(upcoming.length > 0 || !kind || kind.slug === "community-calls") && (
            <section id="next" aria-labelledby="next-title" className="scroll-mt-16">
              <SectionHead id="next-title">Next</SectionHead>
              <div className="mt-8">
                {upcoming.length > 0 ? (
                  <Featured e={upcoming[0]} />
                ) : (
                  <p className="type-body text-paper-text-secondary">The next community call is on the last Thursday of the month.</p>
                )}
              </div>
            </section>
          )}

          {upcoming.length > 1 && (
            <section id="upcoming" aria-labelledby="upcoming-title" className="scroll-mt-16">
              <SectionHead id="upcoming-title">Upcoming</SectionHead>
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {upcoming.slice(1).map((e) => (
                  <Card key={e.date + e.title} e={e} upcoming />
                ))}
              </div>
            </section>
          )}

          <section id="past" aria-labelledby="past-title" className="scroll-mt-16">
            <SectionHead id="past-title">Past events</SectionHead>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {past.slice(0, FIRST).map((e) => (
                <Card key={e.date + e.title} e={e} />
              ))}
            </div>
            {past.length > FIRST && (
              <details className="group mt-5">
                <summary className="type-action inline-flex cursor-pointer list-none items-center gap-2 border border-paper-line-strong px-5 py-2 text-paper-text-primary hover:bg-paper-surface-hover [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Show all past events ({past.length})</span>
                  <span className="hidden group-open:inline">Show fewer</span>
                </summary>
                <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {past.slice(FIRST).map((e) => (
                    <Card key={e.date + e.title} e={e} />
                  ))}
                </div>
              </details>
            )}
          </section>
        </Container>
      </div>
    </>
  );
}
