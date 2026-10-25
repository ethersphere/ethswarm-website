import { useMemo, useState } from "react";
import { REPO_INFO, REPOS, isRepo, releasesSince, type Release, type Repo } from "@/lib/releases/types";
import { DarkSelect } from "./DarkSelect";
import { formatReleaseDate } from "./ReleaseCard";
import type { SinceFilter } from "./filters";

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
      <span aria-hidden="true" className="upgrade-trim bl-far hidden xl:block" />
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
        <DarkSelect
          label="Project"
          value={repo}
          options={REPOS.map((r) => ({ value: r, label: REPO_INFO[r].label }))}
          onChange={(value) => {
            if (!isRepo(value)) return;
            setRepo(value);
            setVersion(releases.find((r) => r.repo === value)?.version ?? "");
          }}
          className="w-full sm:w-auto"
        />
        <DarkSelect
          label="Version you run"
          value={version}
          options={versions.map((r) => ({ value: r.version, label: `${r.version} — ${formatReleaseDate(r.date)}` }))}
          onChange={setVersion}
          className="w-full sm:w-auto lg:w-[260px]"
        />
        <button
          type="submit"
          className="type-action inline-flex h-9 items-center border border-line-default bg-bg-surface px-5 text-accent-default transition-colors outline-none hover:bg-bg-surface-hover hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-text-primary active:text-accent-pressed"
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
