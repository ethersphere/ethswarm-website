import { useMemo, useState } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { REPO_INFO, REPOS, isRepo, releasesSince, type Release, type Repo } from "@/lib/releases/types";
import { formatReleaseDate } from "./ReleaseCard";
import type { SinceFilter } from "./filters";

/* Native selects, dressed as the design's trigger: square, a line border, mono text. */
function Select({ label, value, onChange, children }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <label className="relative w-full sm:w-auto">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="type-label-value h-9 w-full min-w-35 cursor-pointer appearance-none border border-line-default bg-transparent pr-8 pl-3 text-text-primary transition-colors hover:border-line-strong"
      >
        {children}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-text-secondary" />
    </label>
  );
}

/*
 * Upgrade check: "What's changed since your version?" Always open. Pick a project and the
 * release you run; Go keeps only the newer releases of that project and dims the others.
 */
export function SinceControl({
  releases,
  since,
  onApply,
  onClear,
}: {
  releases: Release[];
  since: SinceFilter | null;
  onApply: (since: SinceFilter) => void;
  onClear: () => void;
}) {
  const [repo, setRepo] = useState<Repo>(since?.repo ?? "bee");
  const versions = useMemo(() => releases.filter((r) => r.repo === repo), [releases, repo]);
  const [version, setVersion] = useState(since?.version ?? versions[0]?.version ?? "");

  const summary = useMemo(() => {
    if (!since) return null;
    const newer = releasesSince(releases, since.repo, since.version);
    return { count: newer.length, breaking: newer.filter((r) => r.breaking).length };
  }, [releases, since]);

  return (
    <section aria-labelledby="upgrade-check" className="upgrade-panel mt-8 p-6 sm:mt-12 sm:p-8">
      <p className="type-label mb-2 hidden text-text-secondary sm:block">Upgrade check</p>
      <h2 id="upgrade-check" className="type-h3 mb-2 text-text-primary">
        What’s changed since your version?
      </h2>
      <p className="type-body-small mb-3 text-text-secondary sm:mb-6">
        Pick the release you’re running<span className="hidden sm:inline"> and see everything that’s shipped since</span>.
      </p>
      <form
        className="flex flex-wrap items-center gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (version) onApply({ repo, version });
        }}
      >
        <Select
          label="Project"
          value={repo}
          onChange={(value) => {
            if (!isRepo(value)) return;
            setRepo(value);
            setVersion(releases.find((r) => r.repo === value)?.version ?? "");
          }}
        >
          {REPOS.map((r) => (
            <option key={r} value={r}>
              {REPO_INFO[r].label}
            </option>
          ))}
        </Select>
        <Select label="Version you run" value={version} onChange={setVersion}>
          {versions.map((r) => (
            <option key={r.version} value={r.version}>
              {r.version} — {formatReleaseDate(r.date)}
            </option>
          ))}
        </Select>
        <button
          type="submit"
          className="type-action inline-flex h-9 items-center border border-line-default bg-bg-surface px-5 text-accent-default transition-colors hover:bg-bg-surface-hover hover:text-accent-hover active:text-accent-pressed"
        >
          Go
        </button>
        {summary && (
          <p className="type-action ml-1 flex items-center gap-3 text-text-primary" aria-live="polite">
            <span>
              {summary.count} release{summary.count === 1 ? "" : "s"} since
              {summary.breaking > 0 && <span className="type-caption"> · {summary.breaking} breaking</span>}
            </span>
            <button
              type="button"
              onClick={onClear}
              title="Clear the filter"
              aria-label="Clear the filter"
              className="-mx-[5px] -my-[3px] px-[5px] py-[3px] font-mono text-lg leading-none font-normal text-text-secondary transition-colors hover:text-text-primary"
            >
              ✕
            </button>
          </p>
        )}
      </form>
    </section>
  );
}
