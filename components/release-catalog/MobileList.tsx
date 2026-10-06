import { sitePath } from "@/components/Link";
import { REPO_INFO, REPOS, type Release, type Repo } from "@/lib/releases/types";
import { cn } from "@/utils/cn";
import { ReleaseCard } from "./ReleaseCard";

type MobileListProps = {
  releases: Release[];
  years: string[];
  visible: Set<Release>;
  term: string;
  repo: Repo | null;
  onRepoChange: (repo: Repo | null) => void;
};

/* Below 640px the three lanes merge into one chronological list; the repo tabs filter it. */
export function MobileList({ releases, years, visible, term, repo, onRepoChange }: MobileListProps) {
  const shown = releases.filter((r) => visible.has(r));

  return (
    <div className="sm:hidden">
      <div className="sticky top-14 z-10 -mx-4 space-y-2 border-b border-line-default bg-bg-page px-4 py-3">
        <div className="flex gap-2" role="group" aria-label="Project">
          {REPOS.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={repo === r}
              onClick={() => onRepoChange(repo === r ? null : r)}
              className={cn(
                "type-caption rounded-sm border px-2.5 py-1.5",
                repo === r ? "border-text-primary bg-text-primary text-bg-surface" : "border-line-strong bg-bg-surface text-text-secondary",
              )}
            >
              {REPO_INFO[r].label}
            </button>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {years.map((year) => (
            <a
              key={year}
              href={sitePath(`/release-catalog/#releases-${year}`)}
              className="type-caption shrink-0 rounded-sm border border-line-strong bg-bg-surface px-2.5 py-1.5 text-text-secondary tabular-nums"
            >
              {year}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {shown.map((release, i) => {
          const year = release.date.slice(0, 4);
          const marker = i === 0 || shown[i - 1].date.slice(0, 4) !== year;
          return (
            <div key={`${release.repo}@${release.version}`} id={marker ? `releases-${year}` : undefined} className="scroll-mt-40">
              <ReleaseCard release={release} term={term} showRepo />
            </div>
          );
        })}
      </div>
    </div>
  );
}
