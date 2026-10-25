import { useCallback, useEffect, useRef, useState } from "react";
import { REPO_INFO, REPOS, type Release, type Repo } from "@/lib/releases/types";
import { cn } from "@/utils/cn";
import { ReleaseCard } from "./ReleaseCard";
import { REPO_STYLE } from "./repo-style";

/* A small overshoot then settle; every lane takes the same time so they land together. */
function easeOutBack(t: number) {
  const c1 = 0.45;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function animateScrollTo(el: HTMLElement, target: number, duration: number) {
  const start = el.scrollTop;
  const end = Math.max(0, Math.min(target, el.scrollHeight - el.clientHeight));
  const startTime = performance.now();
  // Scroll snapping would re-snap on every frame and flatten the overshoot into a plain
  // glide, so it stands down for the animation; the target is itself a snap position.
  const snap = el.style.scrollSnapType;
  el.style.scrollSnapType = "none";
  const step = (now: number) => {
    const t = Math.min((now - startTime) / duration, 1);
    el.scrollTop = start + (end - start) * easeOutBack(t);
    if (t < 1) requestAnimationFrame(step);
    else el.style.scrollSnapType = snap;
  };
  requestAnimationFrame(step);
}

type LanesProps = {
  releases: Release[];
  years: string[];
  visible: Set<Release>;
  term: string;
  /** Lanes not in focus are dimmed, never emptied (the "since" flow). */
  focusRepo: Repo | null;
};

const columns = "grid grid-cols-[54px_repeat(3,minmax(0,1fr))]";
const thinScrollbar = "[scrollbar-color:var(--color-line-default)_transparent] [scrollbar-width:thin]";

/*
 * Desktop view: three lanes (bee, bee-js, swarm-cli) that scroll independently inside a
 * 640px window, with a year axis on the left that moves all three to the same year.
 */
export function Lanes({ releases, years, visible, term, focusRepo }: LanesProps) {
  const laneRefs = useRef<Partial<Record<Repo, HTMLDivElement | null>>>({});
  const [currentYear, setCurrentYear] = useState(years[0]);

  const jumpTo = (year: string) => {
    const jobs: { lane: HTMLDivElement; target: number }[] = [];
    let maxDistance = 0;
    REPOS.forEach((repo) => {
      const lane = laneRefs.current[repo];
      const group = lane?.querySelector<HTMLElement>(`[data-year="${year}"]`);
      if (!lane || !group) return;
      // Aim at the year's first visible card, 10px below the top, as the lane rests on load.
      const anchor = group.querySelector<HTMLElement>("[data-card]:not(.hidden)") ?? group;
      const offset = anchor.getBoundingClientRect().top - lane.getBoundingClientRect().top + lane.scrollTop;
      const target = Math.max(0, Math.min(offset - 10, lane.scrollHeight - lane.clientHeight));
      maxDistance = Math.max(maxDistance, Math.abs(target - lane.scrollTop));
      jobs.push({ lane, target });
    });
    const duration = Math.min(1700, Math.max(500, maxDistance * 0.55));
    jobs.forEach(({ lane, target }) => animateScrollTo(lane, target, duration));
  };

  // The bee lane decides which year is current on the axis.
  const updateCurrentYear = useCallback(() => {
    const lane = laneRefs.current.bee;
    if (!lane) return;
    const threshold = lane.getBoundingClientRect().top + 4;
    let current = years[0];
    let closest = -Infinity;
    lane.querySelectorAll<HTMLElement>("[data-year]").forEach((group) => {
      const top = group.getBoundingClientRect().top;
      if (top <= threshold && top > closest) {
        closest = top;
        current = group.dataset.year!;
      }
    });
    setCurrentYear(current);
  }, [years]);

  useEffect(updateCurrentYear, [updateCurrentYear, visible]);

  // A filter changes what each lane holds: start every lane again at its first visible
  // card, so the card tops line up across the three lanes (Andrea, #8).
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    REPOS.forEach((repo) => {
      const lane = laneRefs.current[repo];
      if (lane) lane.scrollTop = 0;
    });
    updateCurrentYear();
  }, [visible, updateCurrentYear]);

  return (
    <div className="hidden sm:block">
      <div className={cn(columns, "mt-12 border-b border-line-default")}>
        <span />
        {REPOS.map((repo) => {
          const total = releases.filter((r) => r.repo === repo).length;
          const shown = releases.filter((r) => r.repo === repo && visible.has(r)).length;
          return (
            <p key={repo} className="flex items-baseline gap-2 px-4 pt-2.5 pb-[9px]">
              <span className={cn("type-action", REPO_STYLE[repo].text)}>{REPO_INFO[repo].label}</span>
              <span className="type-caption text-text-muted">{REPO_INFO[repo].description}</span>
              <span className="type-caption ml-auto text-text-muted tabular-nums">
                {shown === total ? total : `${shown}/${total}`}
              </span>
            </p>
          );
        })}
      </div>

      <div className={cn(columns, "h-160")}>
        <nav aria-label="Jump to year" className="relative overflow-hidden pt-2">
          <span aria-hidden="true" className="absolute top-2 bottom-0 left-[7px] w-px bg-line-default" />
          <ul>
            {years.map((year) => (
              <li key={year}>
                <button
                  type="button"
                  title={`Jump to ${year}`}
                  onClick={() => jumpTo(year)}
                  className={cn(
                    "type-label-value relative block py-[5px] pl-[17px] transition-colors hover:text-text-primary",
                    "before:absolute before:top-1/2 before:left-1 before:-mt-[3.5px] before:size-[7px] before:rounded-full before:transition-transform",
                    currentYear === year
                      ? "text-text-primary before:scale-130 before:bg-text-primary"
                      : "text-text-muted before:bg-line-default",
                  )}
                >
                  {year}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {REPOS.map((repo) => (
          <div
            key={repo}
            ref={(el) => {
              laneRefs.current[repo] = el;
            }}
            onScroll={repo === "bee" ? updateCurrentYear : undefined}
            className={cn(
              "h-full snap-y snap-proximity scroll-pt-2.5 overflow-y-auto overscroll-contain transition-opacity",
              thinScrollbar,
              focusRepo && focusRepo !== repo && "opacity-[0.22]",
            )}
          >
            <div className="px-4 pb-10">
              {/*
               * One group per year, always rendered, so the axis can find every year even when
               * filtered. A group with nothing visible takes no space, so the first visible card
               * sits 10px below the top in every lane.
               */}
              {(() => {
                const groups = years.map((year) => {
                  const cards = releases.filter((r) => r.repo === repo && r.date.startsWith(year));
                  return { year, cards, shown: cards.some((r) => visible.has(r)) };
                });
                const first = groups.findIndex((g) => g.shown);
                return groups.map(({ year, cards, shown }, i) => (
                  <section
                    key={year}
                    data-year={year}
                    aria-label={`${REPO_INFO[repo].label} ${year}`}
                    className={!shown ? undefined : i === first ? "pt-2.5" : "pt-7"}
                  >
                    {cards.map((release) => (
                      <div key={release.version} data-card className={cn("mb-6 snap-start", !visible.has(release) && "hidden")}>
                        <ReleaseCard release={release} term={term} />
                      </div>
                    ))}
                  </section>
                ));
              })()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
