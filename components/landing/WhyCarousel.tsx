import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { useSwipe } from "@/utils/swipe";
import { why, whyStories } from "@/data/landing";
import { cn } from "@/utils/cn";

const pad = (n: number) => String(n).padStart(2, "0");

function Chevron({ left }: { left?: boolean }) {
  return (
    <svg viewBox="0 0 8.5 17" fill="none" stroke="currentColor" aria-hidden="true" className={cn("h-4 w-2 shrink-0 max-md:text-accent-default", left && "rotate-180")}>
      <path d="M.5.5 8 8.5.5 16.5" />
    </svg>
  );
}

/*
 * "Why Swarm exists" (Figma "Section / Why Swarm exists", 7639:1268): eight problem /
 * answer pairs, one at a time. The strip above the card shows where you are and takes a
 * click on any of its eight segments; "Story link" previous / next carry the neighbours'
 * titles and wrap at both ends; the arrow keys step them too. Without JavaScript the
 * first story shows.
 *
 * At 390 (8034:5347) the strip moves under the card, where it closes it, the two halves stack
 * 32 apart, the "01 / 08" counter goes (Andrea, #48), and the chevrons are orange. The answer
 * carries the story's title under "Swarm's answer:" (4 under it, the text 12 below), since the two
 * halves no longer sit side by side to make the point, and its first sentence loses the bold
 * (Andrea, #48, 25 Oct); the card ends 32 above the strip. At every width the card is as tall as
 * the tallest story, so the page below stays still as the stories change (Andrea, #75); below 1024
 * a sideways swipe steps them too.
 *
 * At 768 (LANDING · 768 8113:5419) the intro runs to 600, 12 under the title and 24 above the strip;
 * the halves sit 24 into the card, their text 8 under the label, both in body type; the neighbours'
 * titles wrap in 150, in three equal columns with the counter centred.
 */
export function WhyCarousel() {
  const [index, setIndex] = useState(0);
  const count = whyStories.length;
  const go = (to: number) => setIndex((to + count) % count);
  const prev = whyStories[(index - 1 + count) % count];
  const next = whyStories[(index + 1) % count];
  const swipe = useSwipe((step) => go(index + step));

  return (
    <section className="py-30" aria-labelledby="why-swarm-exists">
      <Container>
        <div className="max-w-[32.5rem] md:max-lg:max-w-[37.5rem]">
          <p className="type-label text-green-name">{why.label}</p>
          <h2 id="why-swarm-exists" className="type-h2 mt-3 whitespace-pre-line text-text-primary max-md:mt-2">
            {why.title}
          </h2>
          <p className="type-body mt-6 text-text-secondary max-lg:mt-3 max-md:mt-4">{why.text}</p>
        </div>

        <div
          className="mt-12 flex flex-col max-lg:mt-6 max-md:mt-10"
          role="group"
          aria-roledescription="carousel"
          aria-label="Problems and Swarm's answers"
          {...swipe}
          onKeyDown={(event) => {
            // The arrow keys step the stories while focus is anywhere in the carousel (Andrea, 19 Oct).
            const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
            if (!step) return;
            event.preventDefault();
            go(index + step);
          }}
        >
          <div className="relative h-0.5 max-md:order-2">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-line-default" />
            <span
              aria-hidden="true"
              className="absolute bottom-0 h-[1.5px] bg-text-primary transition-[left] duration-300 motion-reduce:transition-none"
              style={{ left: `${(index / count) * 100}%`, width: `${100 / count}%` }}
            />
            <div className="absolute inset-x-0 -top-3 flex h-6">
              {whyStories.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Story ${i + 1}: ${s.title}`}
                  aria-current={i === index ? "true" : undefined}
                  className="flex-1 cursor-pointer outline-none focus-visible:outline-1 focus-visible:outline-text-primary"
                />
              ))}
            </div>
          </div>

          {/* Every story sits in the same cell, the others hidden, so the card is as tall as the
              tallest one and the bottom rule never jumps (Andrea, 19 Oct). */}
          <div aria-live="polite" className="grid border-b border-line-default max-md:border-b-0 max-md:pt-4 max-md:pb-8">
            {whyStories.map((s, i) => (
              <div
                key={s.title}
                aria-hidden={i !== index}
                className={cn("grid content-start [grid-area:1/1] md:grid-cols-[1fr_1px_1fr] md:gap-6", i !== index && "invisible")}
              >
                <div className="pt-14 pb-8 max-lg:pt-6 max-lg:pb-6 max-md:p-0">
                  <p className="type-label text-text-muted">The problem</p>
                  <p className="mt-6 font-display text-base leading-7 font-medium text-text-secondary max-lg:type-body max-lg:mt-2">{s.problem}</p>
                </div>
                <span aria-hidden="true" className="story-divider hidden md:block" />
                <div className="pt-6 pb-8 md:px-6 md:pt-14 md:max-lg:px-0 md:max-lg:pt-6 md:max-lg:pb-6 max-md:pt-8 max-md:pb-0">
                  <p className="type-label text-text-primary max-md:text-text-secondary">
                    Swarm’s answer<span className="md:hidden">:</span>
                  </p>
                  <p className="type-label mt-1 text-text-primary md:hidden">{s.title}</p>
                  {/* The first sentence leads in text/primary at Medium (not at 390); the rest is text/secondary. */}
                  <p className="type-body mt-6 max-w-[27.5rem] text-text-secondary max-lg:mt-2 max-md:mt-3">
                    <span className="text-text-secondary md:font-medium md:text-text-primary">{s.answer.slice(0, s.answer.indexOf(". ") + 1)}</span>
                    {s.answer.slice(s.answer.indexOf(". ") + 1)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 pt-2 max-md:order-3 max-md:grid-cols-2 max-md:py-4 md:max-lg:grid-cols-3 md:max-lg:pt-4">
            <button type="button" onClick={() => go(index - 1)} className="group flex h-11 cursor-pointer items-center gap-3 text-left max-md:h-8 text-text-secondary hover:text-text-primary">
              <Chevron left />
              <span className="type-label md:max-lg:max-w-[9.375rem]">
                <span className="sr-only">Previous: </span>
                {prev.title}
              </span>
            </button>
            <p className="type-label text-text-muted tabular-nums max-md:hidden md:max-lg:text-center md:max-lg:text-text-secondary">
              {pad(index + 1)} / {pad(count)}
            </p>
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="flex h-11 cursor-pointer items-center justify-end gap-3 text-right max-md:h-8 text-text-secondary hover:text-text-primary"
            >
              <span className="type-label md:max-lg:max-w-[9.375rem]">
                <span className="sr-only">Next: </span>
                {next.title}
              </span>
              <Chevron />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
