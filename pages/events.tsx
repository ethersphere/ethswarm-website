import type { GetStaticProps } from "next";
import Head from "next/head";
import { Fragment } from "react";
import { CalendarPicker } from "@/components/events/CalendarPicker";
import { Hero } from "@/components/events/Hero";
import { Container } from "@/components/layout/Container";
import { sitePath } from "@/components/Link";
import { splitEvents, type SwarmEvent } from "@/lib/events";
import { cn } from "@/utils/cn";

type Props = { upcoming: SwarmEvent[]; past: SwarmEvent[] };

export const getStaticProps: GetStaticProps<Props> = async () => ({ props: splitEvents() });

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const month = (d: string) => MONTHS[Number(d.slice(5, 7)) - 1];
const day = (d: string) => d.slice(8, 10);
const longDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** An agenda or topic line: "<strong>…</strong>" lead words in the primary colour. */
function Item({ text }: { text: string }) {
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
    <time dateTime={date} className="flex w-14 shrink-0 flex-col items-center border border-paper-line-strong py-1.5" aria-label={longDate(date)}>
      <span className="type-label text-paper-text-muted">{month(date)}</span>
      <span className="type-h3 text-paper-text-primary tabular-nums">{day(date)}</span>
    </time>
  );
}

function Links({ links }: Pick<SwarmEvent, "links">) {
  const cls = "type-link text-paper-text-secondary underline-offset-2 hover:text-paper-text-primary hover:underline";
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {links.map((l) => (
        <a key={l.href + l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>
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
          {e.level ? ` · ${e.level}` : ""}
        </p>
        <h3 className={cn("mt-1 text-paper-text-primary", big ? "type-h2" : "type-h3")}>{e.title}</h3>
        {e.subtitle && <p className="type-body-small mt-1 text-paper-text-secondary">{e.subtitle}</p>}
        <p className="type-label-value mt-2 text-paper-text-muted">
          {e.place.toUpperCase()} · {e.time}
        </p>
      </div>
    </div>
  );
}

/* "Community call" featured card (the frame's wide card): poster left, details right. */
function Featured({ e }: { e: SwarmEvent }) {
  return (
    <article className="grid border border-paper-line-strong bg-paper-surface lg:grid-cols-[1.4fr_1fr]">
      <img src={sitePath(e.image)} alt="" className="aspect-video w-full self-center object-cover" />
      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <Heading e={e} big />
        {e.intro && <p className="type-body-small text-paper-text-secondary">{e.intro}</p>}
        <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-paper-text-muted">
          {e.items.map((it) => (
            <li key={it} className="type-body-small text-paper-text-secondary">
              <Item text={it} />
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col items-start gap-4 pt-2">
          <Links links={e.links} />
          {e.calendar && <CalendarPicker event={e.calendar} />}
        </div>
      </div>
    </article>
  );
}

/* A past event in the grid: poster, then the head, the first lines of the agenda, the recordings. */
function Card({ e }: { e: SwarmEvent }) {
  return (
    <article className="flex flex-col border border-paper-line-strong bg-paper-surface">
      <img src={sitePath(e.image)} alt="" loading="lazy" className="aspect-video w-full object-cover" />
      <div className="flex flex-1 flex-col gap-4 p-5">
        <Heading e={e} />
        <ul className="flex flex-col gap-1.5">
          {e.items.slice(0, 3).map((it) => (
            <li key={it} className="type-body-small line-clamp-2 text-paper-text-secondary">
              <Item text={it} />
            </li>
          ))}
        </ul>
        {(e.links.length > 0 || e.calendar) && (
          <div className="mt-auto flex flex-col items-start gap-4 pt-1">
            {e.links.length > 0 && <Links links={e.links} />}
            {e.calendar && <CalendarPicker event={e.calendar} />}
          </div>
        )}
      </div>
    </article>
  );
}

/*
 * Events, from the lo-fi frame "events_wireframe" (4351:8419): the hero, then Upcoming and Past
 * events. No hi-fi frame: the hero as the story pages' (an artwork of its own), the listing on
 * the paper surface like the Reading Room pages. The frame's conference cards (CryptoMondays, ETHPrague, …) are
 * placeholders with lorem ipsum and have no source: only Swarm's own calls and workshops are
 * listed (docs/missing-content.md).
 */
export default function EventsPage({ upcoming, past }: Props) {
  return (
    <>
      <Head>
        <title>Events · Swarm</title>
        <meta name="description" content="Monthly community calls, annual summit, conference appearances, workshops, and hackathons. Online and in person — all in one place." />
      </Head>
      <Hero />

      <div className="overflow-x-clip bg-paper-bg">
        {/* Upcoming / Past Events as the frame draws them: two tabs, Upcoming open. A plain link
            to each panel; the open one is the panel in the address (#past), so the switch works
            without JavaScript, can be linked to, and the back button undoes it. */}
        <Container className="group/tabs pt-14 pb-24">
          <nav aria-label="Events" className="type-h2 flex gap-3">
            <a
              href={sitePath("/events/#upcoming")}
              className="text-paper-text-primary group-has-[#past:target]/tabs:text-paper-text-muted hover:text-paper-text-primary"
            >
              Upcoming
            </a>
            <span aria-hidden="true" className="text-paper-text-muted">
              /
            </span>
            <a
              href={sitePath("/events/#past")}
              className="text-paper-text-muted group-has-[#past:target]/tabs:text-paper-text-primary hover:text-paper-text-primary"
            >
              Past Events
            </a>
          </nav>

          <section id="upcoming" aria-label="Upcoming events" className="mt-10 scroll-mt-40 group-has-[#past:target]/tabs:hidden">
            {/* The next event as the frame's wide banner, the ones after it as cards below. */}
            {upcoming.length > 0 ? (
              <>
                <Featured e={upcoming[0]} />
                {upcoming.length > 1 && (
                  <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {upcoming.slice(1).map((e) => (
                      <Card key={e.date + e.title} e={e} />
                    ))}
                  </div>
                )}
              </>
            ) : (
              <p className="type-body text-paper-text-secondary">The next community call is on the last Thursday of the month.</p>
            )}
          </section>

          <section id="past" aria-label="Past events" className="mt-10 hidden scroll-mt-40 group-has-[#past:target]/tabs:block">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {past.map((e) => (
                <Card key={e.date + e.title} e={e} />
              ))}
            </div>
          </section>
        </Container>
      </div>
    </>
  );
}
