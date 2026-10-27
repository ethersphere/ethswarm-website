import { useEffect, useRef, useState, type ReactNode } from "react";
import Link, { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { DownloadIcon } from "@/components/icons";
import { registerHref, storyId, type PossibilityStory } from "@/data/possibility";
import { cn } from "@/utils/cn";
import { useSwipe } from "@/utils/swipe";

const pad = (n: number) => String(n).padStart(2, "0");

/* "Build state" (7637:1087): a two-part switch; the lit half says whether the story is claimed. */
function BuildState({ state }: { state: PossibilityStory["state"] }) {
  const half = (on: boolean, label: string) => (
    <span className={cn("type-caption px-2.5 py-[3px]", on ? "bg-bg-surface-hover text-text-primary" : "text-text-muted")}>{label}</span>
  );
  return (
    <span className="inline-flex border border-line-default p-0.5">
      {half(state === "claimed", "Claimed")}
      {half(state === "open", "Yours to take")}
    </span>
  );
}

/**
 * The register rows' chevron ("Chevron", 8 by 16, a 1px accent stroke) in a 16px slot; `center` centres it (Inside Swarm, Vision).
 * At 390 it is back (Andrea, #48), in a 24 box at the row's top right.
 */
export function RowChevron({ center = false, className }: { center?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex w-4 shrink-0 self-center max-md:size-6 max-md:items-center max-md:justify-center max-md:self-start", center && "justify-center", className)}>
      <svg viewBox="0 0 9 17" fill="none" stroke="currentColor" className="h-4 w-2 text-accent-default">
        <path d="M.5.5 8.5 8.5.5 16.5" />
      </svg>
    </span>
  );
}

/*
 * "Full use case (PDF)" ("Text link / pdf" 7788:7932) in the 36px box the frames give it.
 * The story's PDF in public/papers/ (#20). A story without a file shows it as plain text,
 * as every link without a destination; with a file it is the download link, the mark
 * lighter and drawn heavier on hover.
 */
export function PdfLink({ href, className }: { href?: string; className?: string }) {
  const body = (
    <>
      Full use case (PDF)
      <DownloadIcon className={cn("size-4 shrink-0 text-accent-default", href && "group-hover:text-accent-hover group-hover:[stroke-width:0.5]")} />
    </>
  );
  return (
    <div className={cn("flex h-9 items-center", className)}>
      {href ? (
        <a href={sitePath(href)} target="_blank" rel="noopener" className="group type-link inline-flex items-center gap-1.5 text-text-secondary hover:font-medium hover:text-text-primary">
          {body}
        </a>
      ) : (
        <p className="type-link inline-flex items-center gap-1.5 text-text-secondary">{body}</p>
      )}
    </div>
  );
}

/**
 * A story's title with its build state, and the line under it. `twoLines` keeps two lines
 * for it whatever its length (Inside Swarm and Vision: a fixed 56 in the frame; Landing: 28).
 */
export function StoryHead({ story, twoLines = false }: { story: PossibilityStory; twoLines?: boolean }) {
  // At 390 (8034:5385) the build state follows the line, 30 under it. At 768 (8113:5419, 8113:5985;
  // Andrea, #63) it sits at the right of the title row, which holds two lines of title (72).
  return (
    <div className="max-md:flex max-md:flex-col">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 max-md:contents md:max-lg:min-h-18 md:max-lg:flex-nowrap md:max-lg:items-start md:max-lg:justify-between">
        <h3 className="type-h2 text-text-primary md:max-lg:max-w-[21rem]">{story.title}</h3>
        <span className="flex max-md:order-3 max-md:mt-[30px] md:max-lg:shrink-0 md:max-lg:pt-1.5">
          <BuildState state={story.state} />
        </span>
      </div>
      <p className={cn("type-body mt-3 text-text-secondary max-md:order-2", twoLines && "min-h-14")}>{story.lead}</p>
    </div>
  );
}

/* Landing's card ("Register row / Landing"): the story read three ways, one row each. */
function LandingCard({ story }: { story: PossibilityStory }) {
  return (
    <>
      <StoryHead story={story} />

      {/* At 390 (8034:5385) the rows are 24 under the card's head, the rules under each row, the
          label on one line over a body-size sentence, the chevron at the top right. */}
      {/* At 768 (8113:5419) 32 under the head; each row hugs its copy: the label in a 144 column at
          text/primary, the sentence in 500, the chevron in a 24 box at the row's top right. */}
      <ul className="mt-12 max-lg:mt-8 max-md:mt-6">
        {story.registers.map((row) => {
          return (
            <li key={row.label} className="hairline-t max-md:hairline-b">
              <Link
                href={registerHref(story, row.label)}
                className="group row-lit flex min-h-24 flex-col gap-3 py-5 pr-4 outline-none [--row-gap:0px] after:bottom-[-1px] focus-visible:outline-1 focus-visible:outline-text-primary max-md:grid max-md:min-h-0 max-md:grid-cols-[1fr_1.5rem] max-md:gap-x-0 max-md:gap-y-2.5 max-md:py-4 max-md:pr-0 md:flex-row md:gap-10 md:max-lg:min-h-0 md:max-lg:gap-5 md:max-lg:py-4"
              >
                {/* "Register row / Landing" (7865:10878, current file): "Read it as …" in a 140
                    column, muted, lighting to text/primary with the rules on hover (#26). */}
                <p className="type-label w-[140px] shrink-0 text-text-muted transition-colors group-hover:text-text-primary max-lg:w-[144px] max-lg:text-text-primary max-md:w-auto max-md:text-text-muted">
                  Read it as {row.label.toLowerCase()}
                </p>
                <p className="type-body-small flex-1 text-text-secondary max-md:type-body max-md:col-start-1 md:mr-8 md:max-lg:mr-0 md:max-lg:max-w-[31.25rem]">{row.text}</p>
                <RowChevron className="max-md:col-start-2 max-md:row-span-2 max-md:row-start-1 md:ml-auto md:max-lg:size-6 md:max-lg:items-center md:max-lg:justify-center md:max-lg:self-start" />
              </Link>
            </li>
          );
        })}
      </ul>
      <PdfLink href={story.pdf} className="mt-12 max-lg:mt-6 max-md:mt-4" />
    </>
  );
}

/*
 * "Possibility spaces" (Landing: 7669:10405, "Possibility carousel" Page=Landing): the
 * section header with its dot-field signature, an index of the stories (01–11), and one
 * story at a time, read three ways ("Register row / Landing"). Choosing a number swaps the
 * whole card. Each tab carries its story's anchor (storyId), so a link to
 * /vision/#decentralized-frontend lands on the tabs with that story open. Hover on the
 * register rows is not defined; the label brightens, as on the other row lists.
 *
 * At 390 (Landing 8034:5385; Andrea, #48) the column gets its own dot field, the index scrolls
 * under a fade with no counter, and the register chevrons are back.
 *
 * Below 1024 every story is laid out in the same cell, the others hidden, so the card is as tall as
 * the tallest story and the page below holds still as the reader steps through; a sideways swipe
 * steps them too (Andrea, #75). At 1024 and up only the story shown is laid out, as before.
 */
export function Possibility({
  label,
  title,
  text,
  stories,
  card = LandingCard,
  className,
}: {
  label: string;
  title: string;
  text: string;
  stories: PossibilityStory[];
  /** The story card: Landing's three registers by default; Inside Swarm leads with the architecture. */
  card?: (props: { story: PossibilityStory; index: number }) => ReactNode;
  /** Extra classes for the section (Vision's frame leaves 120 under it, not 80). */
  className?: string;
}) {
  const Card = card;
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipe = useSwipe((step) => setIndex((index + step + stories.length) % stories.length));

  // Arrow keys step the stories: right advances, left from the first wraps to the last (implementation notes).
  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + stories.length) % stories.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  // Open the story named in the address (#decentralized-frontend), on arrival and on a later jump.
  useEffect(() => {
    const open = () => {
      const i = stories.findIndex((s) => `#${storyId(s)}` === window.location.hash);
      if (i >= 0) setIndex(i);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [stories]);

  return (
    <section className={cn("relative overflow-x-clip py-20", className)} aria-labelledby="possibility-spaces">
      {/* On the content column's right edge (at 1440: x 1300), also when the window is narrower: below 1280 the column keeps a 16px gutter. */}
      <div aria-hidden="true" className="column-edge absolute top-0 left-[min(calc(50%+564px),calc(100%-16px))] xl:left-[calc(50%+580px)] hidden h-100 lg:block" />
      {/* At 390 on the column's right edge, from the intro's foot past the index (8034:5385). */}
      <div aria-hidden="true" className="column-edge absolute top-[241px] right-gutter h-90 md:hidden" />
      <Container>
        <div className="flex flex-col gap-11 lg:flex-row lg:items-start">
          <div className="max-w-[32.5rem] md:max-lg:max-w-[41.25rem] lg:shrink-0">
            <p className="type-label text-green-name">{label}</p>
            <h2 id="possibility-spaces" className="type-h3 mt-3 text-text-primary">
              {title}
            </h2>
            <p className="type-body mt-6 text-text-secondary max-md:mt-5">{text}</p>
          </div>
          <div aria-hidden="true" className="art-possibility-signature hidden h-[136px] flex-1 bg-cover bg-center bg-no-repeat lg:block" />
        </div>
        {/* At 390 (8034:5395) the dot field comes back, drawn for the column with its own fades,
            between the closing line and the index's rule. */}
        <div aria-hidden="true" className="art-possibility-signature-390 mt-5 h-[108px] border-t border-line-read bg-cover bg-center bg-no-repeat md:hidden" />
        {/* At 768 (8113:5419, 8113:5985; Andrea, #63) its own band, 704 x 161 with its fades, 12 under
            the closing line, which is 12 under the intro; the index's rule closes it. */}
        <div aria-hidden="true" className="mt-3 hidden border-t border-line-read pt-3 md:max-lg:block">
          <div className="art-possibility-signature-768 h-[161px] bg-size-[100%_100%] bg-no-repeat" />
        </div>

        <div className="relative mt-6 max-lg:mt-0">
          <div aria-hidden="true" className="tapering-rule" />
          {/* At 390 the index scrolls under a soft fade at the right, 120 wide to the column's edge, with room after the last number to scroll it clear. */}
          <div aria-hidden="true" className="index-fade pointer-events-none absolute top-px -right-gutter z-10 h-[60px] w-[calc(7.5rem+var(--spacing-gutter))] md:hidden" />
          <div role="tablist" aria-label="Stories" onKeyDown={onKeyDown} className="relative mt-5 flex gap-10 overflow-x-auto scrollbar-none pb-[3px] max-lg:-mx-gutter max-lg:mt-2.5 max-lg:-mb-2.5 max-lg:px-gutter max-lg:pt-2.5 max-lg:pb-[13px] max-md:mt-1 max-md:gap-6 max-md:pr-30 md:max-lg:mt-3 md:max-lg:mb-0 md:max-lg:pt-0 md:max-lg:pb-[3px]">
            {stories.map((s, i) => (
              <button
                key={s.title}
                ref={(element) => {
                  tabs.current[i] = element;
                }}
                id={storyId(s)}
                type="button"
                role="tab"
                aria-selected={i === index}
                tabIndex={i === index ? 0 : -1}
                aria-controls="possibility-story"
                title={s.title}
                onClick={() => setIndex(i)}
                className={cn(
                  "type-label relative cursor-pointer scroll-mt-28 pt-[5px] pb-1 tabular-nums transition-colors outline-none hover:text-text-primary focus-visible:outline-1 focus-visible:outline-text-primary",
                  i === index ? "text-text-primary" : "text-text-muted",
                )}
              >
                {pad(i + 1)}
                {/* Its own element, inset 1px each side: the numeral's box is 17 but its glyphs
                    fill 1–16 of it, so a border on the tab would overhang them (Andrea, #21). */}
                {i === index && <span aria-hidden="true" className="absolute right-px -bottom-[3px] left-px h-[1.5px] bg-text-primary" />}
              </button>
            ))}
          </div>
          {/* At 768 the index sits 12 inside each rule (8113:5419, 8113:5985). */}
          <div aria-hidden="true" className="tapering-rule mt-5 max-md:mt-[18px] md:max-lg:mt-3" />
        </div>

        {/* The carousel puts 48 between the rules and the card on Landing, 40 where a reading leads. */}
        <div id="possibility-story" role="tabpanel" aria-live="polite" className={cn("grid", card === LandingCard ? "mt-12 max-lg:mt-8 max-md:mt-6" : "mt-10 max-md:mt-6")} {...swipe}>
          {stories.map((s, i) => (
            <div key={s.title} aria-hidden={i !== index} inert={i !== index} className={cn("min-w-0 [grid-area:1/1]", i !== index && "invisible lg:hidden")}>
              <Card story={s} index={i} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
