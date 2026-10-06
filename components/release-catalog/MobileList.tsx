import { useCallback, useEffect, useRef, useState } from "react";
import { sitePath } from "@/components/Link";
import { REPO_INFO, REPOS, type Release, type Repo } from "@/lib/releases/types";
import { cn } from "@/utils/cn";
import { ReleaseCard } from "./ReleaseCard";
import { REPO_STYLE } from "./repo-style";

type MobileListProps = {
  releases: Release[];
  years: string[];
  visible: Set<Release>;
  term: string;
  repo: Repo | null;
  onRepoChange: (repo: Repo | null) => void;
};

/*
 * Below 640px the three lanes merge into one chronological list. The repo tabs filter it
 * (tap the active one again to show all); the year pills stay pinned under the header
 * and follow the scroll position.
 */
export function MobileList({ releases, years, visible, term, repo, onRepoChange }: MobileListProps) {
  const shown = releases.filter((r) => visible.has(r));
  const pillsRef = useRef<HTMLDivElement>(null);
  const [currentYear, setCurrentYear] = useState(years[0]);

  const updateCurrentYear = useCallback(() => {
    const pills = pillsRef.current;
    if (!pills || pills.offsetParent === null) return; // desktop: the list is hidden
    const line = pills.getBoundingClientRect().bottom + 8;
    const markers = document.querySelectorAll<HTMLElement>("[data-mobile-year]");
    let current = markers[0]?.dataset.mobileYear ?? years[0];
    let closest = -Infinity;
    markers.forEach((marker) => {
      const top = marker.getBoundingClientRect().top;
      if (top <= line && top > closest) {
        closest = top;
        current = marker.dataset.mobileYear!;
      }
    });
    setCurrentYear(current);
  }, [years]);

  useEffect(() => {
    updateCurrentYear();
    window.addEventListener("scroll", updateCurrentYear, { passive: true });
    return () => window.removeEventListener("scroll", updateCurrentYear);
  }, [updateCurrentYear, visible]);

  // Keep the current year's pill centred in its row as the list scrolls. Only the row
  // scrolls: scrollIntoView would also move the page.
  useEffect(() => {
    const row = pillsRef.current;
    const pill = row?.querySelector<HTMLElement>(`[data-pill="${currentYear}"]`);
    if (!row || !pill || row.offsetParent === null) return;
    row.scrollTo({ left: pill.offsetLeft - (row.clientWidth - pill.offsetWidth) / 2, behavior: "smooth" });
  }, [currentYear]);

  return (
    <div className="sm:hidden">
      <div className="mt-12 flex border-b border-line-default" role="group" aria-label="Project">
        {REPOS.map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={repo === r}
            onClick={() => onRepoChange(repo === r ? null : r)}
            className={cn(
              "type-action -mb-px flex-1 border-b-2 px-4 pt-2.5 pb-[9px] text-left transition-opacity",
              REPO_STYLE[r].text,
              repo === r ? cn("opacity-100", REPO_STYLE[r].border) : "border-transparent opacity-50 hover:opacity-80",
            )}
          >
            {REPO_INFO[r].label}
          </button>
        ))}
      </div>

      <div
        ref={pillsRef}
        className="sticky top-14 z-10 -mx-4 overflow-x-auto border-b border-line-default bg-bg-page px-4 py-2.5 whitespace-nowrap [scrollbar-width:none]"
      >
        {years.map((year) => (
          <a
            key={year}
            data-pill={year}
            href={sitePath(`/release-catalog/#releases-${year}`)}
            className={cn(
              "type-label-value mr-2 inline-block border px-[13px] py-1.5 transition-colors",
              currentYear === year ? "border-light-edge text-text-primary" : "border-line-default text-text-muted",
            )}
          >
            {year}
          </a>
        ))}
      </div>

      <div className="mt-1 pt-4">
        {shown.map((release, i) => {
          const year = release.date.slice(0, 4);
          const marker = i === 0 || shown[i - 1].date.slice(0, 4) !== year;
          return (
            <div
              key={`${release.repo}@${release.version}`}
              id={marker ? `releases-${year}` : undefined}
              data-mobile-year={marker ? year : undefined}
              className="mb-5 scroll-mt-32"
            >
              <ReleaseCard release={release} term={term} showRepo />
            </div>
          );
        })}
      </div>
    </div>
  );
}
