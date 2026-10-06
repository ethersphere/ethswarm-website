import { useCallback, useEffect, useRef, useState } from "react";
import { REPO_INFO, REPOS, type Release, type Repo } from "@/lib/releases/types";
import { cn } from "@/utils/cn";
import { ReleaseCard } from "./ReleaseCard";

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
  const step = (now: number) => {
    const t = Math.min((now - startTime) / duration, 1);
    el.scrollTop = start + (end - start) * easeOutBack(t);
    if (t < 1) requestAnimationFrame(step);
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

/*
 * Desktop view: three lanes (bee, bee-js, swarm-cli) that scroll independently,
 * with a year rail on the left that moves all three to the same year.
 */
export function Lanes({ releases, years, visible, term, focusRepo }: LanesProps) {
  const laneRefs = useRef<Partial<Record<Repo, HTMLDivElement | null>>>({});
  const [currentYear, setCurrentYear] = useState(years[0]);

  const jumpTo = (year: string) => {
    const jobs: { lane: HTMLDivElement; target: number }[] = [];
    let maxDistance = 0;
    REPOS.forEach((repo) => {
      const lane = laneRefs.current[repo];
      const marker = lane?.querySelector<HTMLElement>(`[data-year="${year}"]`);
      if (!lane || !marker) return;
      const target = Math.max(0, Math.min(marker.offsetTop - 4, lane.scrollHeight - lane.clientHeight));
      maxDistance = Math.max(maxDistance, Math.abs(target - lane.scrollTop));
      jobs.push({ lane, target });
    });
    const duration = Math.min(1700, Math.max(500, maxDistance * 0.55));
    jobs.forEach(({ lane, target }) => animateScrollTo(lane, target, duration));
  };

  // The bee lane decides which year is "current" on the rail.
  const updateCurrentYear = useCallback(() => {
    const lane = laneRefs.current.bee;
    if (!lane) return;
    const top = lane.getBoundingClientRect().top + 24;
    let current = years[0];
    let closest = -Infinity;
    lane.querySelectorAll<HTMLElement>("[data-year]").forEach((marker) => {
      const rectTop = marker.getBoundingClientRect().top;
      if (rectTop <= top && rectTop > closest) {
        closest = rectTop;
        current = marker.dataset.year!;
      }
    });
    setCurrentYear(current);
  }, [years]);

  useEffect(updateCurrentYear, [updateCurrentYear, visible]);

  return (
    <div className="hidden sm:block">
      <div className="grid grid-cols-[3.5rem_repeat(3,minmax(0,1fr))] gap-x-4 border-b border-line-default pb-3">
        <span />
        {REPOS.map((repo) => {
          const total = releases.filter((r) => r.repo === repo).length;
          const shown = releases.filter((r) => r.repo === repo && visible.has(r)).length;
          return (
            <p key={repo} className={cn("flex items-baseline gap-2", focusRepo && focusRepo !== repo && "opacity-40")}>
              <span className="type-action text-text-primary">{REPO_INFO[repo].label}</span>
              <span className="type-caption text-text-muted">{REPO_INFO[repo].description}</span>
              <span className="type-caption ml-auto text-text-muted tabular-nums">
                {shown === total ? total : `${shown}/${total}`}
              </span>
            </p>
          );
        })}
      </div>

      <div className="grid h-160 grid-cols-[3.5rem_repeat(3,minmax(0,1fr))] gap-x-4">
        <nav aria-label="Jump to year" className="relative pt-4">
          <span aria-hidden="true" className="absolute top-6 bottom-0 left-[3px] w-px bg-line-default" />
          <ul className="space-y-2">
            {years.map((year) => (
              <li key={year}>
                <button
                  type="button"
                  onClick={() => jumpTo(year)}
                  className={cn(
                    "type-caption relative flex items-center gap-2 tabular-nums hover:text-text-primary",
                    currentYear === year ? "font-medium text-text-primary" : "text-text-muted",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn("size-[7px] rounded-full", currentYear === year ? "scale-125 bg-text-primary" : "bg-line-strong")}
                  />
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
              "h-full overflow-y-auto overscroll-contain pr-1 pb-10 transition-opacity",
              focusRepo && focusRepo !== repo && "opacity-25",
            )}
          >
            {/* One group per year, always rendered, so the rail can find every year even when filtered. */}
            {years.map((year) => (
              <section key={year} data-year={year} aria-label={`${REPO_INFO[repo].label} ${year}`} className="space-y-3 pt-4">
                {releases
                  .filter((r) => r.repo === repo && r.date.startsWith(year))
                  .map((release) => (
                    <div key={release.version} className={visible.has(release) ? undefined : "hidden"}>
                      <ReleaseCard release={release} term={term} />
                    </div>
                  ))}
              </section>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
