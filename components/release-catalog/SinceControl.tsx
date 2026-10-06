import { useMemo, useState } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { classifyTopics, TOPIC_ORDER } from "@/lib/releases/topics";
import { REPO_INFO, REPOS, isRepo, releasesSince, type Release, type Repo } from "@/lib/releases/types";
import { formatReleaseDate } from "./ReleaseCard";
import type { SinceFilter } from "./filters";

const selectClass =
  "type-body-small h-10 appearance-none rounded-md border border-line-strong bg-bg-surface pr-9 pl-3 text-text-primary";

function Select({ label, value, onChange, children }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="type-caption text-text-muted">{label}</span>
      <span className="relative">
        <select value={value} onChange={(e) => onChange(e.target.value)} className={selectClass}>
          {children}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-text-muted" />
      </span>
    </label>
  );
}

/* "What's changed since your version?" — pick a repo and the release you run. */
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
  const [open, setOpen] = useState(false);
  const [repo, setRepo] = useState<Repo>("bee");
  const versions = useMemo(() => releases.filter((r) => r.repo === repo), [releases, repo]);
  const [version, setVersion] = useState(versions[0]?.version ?? "");

  const summary = useMemo(() => {
    if (!since) return null;
    const newer = releasesSince(releases, since.repo, since.version);
    const counts: Record<string, number> = {};
    newer.forEach((r) => classifyTopics(r).forEach((t) => (counts[t] = (counts[t] ?? 0) + 1)));
    return {
      from: since.version,
      count: newer.length,
      breaking: newer.filter((r) => r.breaking).length,
      topics: TOPIC_ORDER.filter((t) => counts[t]).map((t) => [t, counts[t]] as const),
    };
  }, [releases, since]);

  if (since && summary) {
    return (
      <div className="rounded-md border border-line-default bg-bg-surface p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="type-body-small text-text-primary">
            {summary.from} → latest {REPO_INFO[since.repo].label} · {summary.count} release{summary.count === 1 ? "" : "s"} since
            {summary.breaking > 0 && <span className="text-text-primary"> · {summary.breaking} breaking</span>}
          </p>
          <button type="button" onClick={onClear} className="type-body-small text-accent-default hover:underline">
            Clear ✕
          </button>
        </div>
        {summary.topics.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {summary.topics.map(([topic, count]) => (
              <li key={topic} className="type-caption rounded-sm border border-line-default px-2 py-1 text-text-secondary">
                {topic}: <span className="text-text-primary">{count}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="type-body-small flex h-10 items-center gap-2 rounded-md border border-line-strong bg-bg-surface px-4 text-text-primary hover:border-text-muted"
      >
        What&apos;s changed since your version?
        <ChevronDownIcon className={open ? "size-4 rotate-180 text-text-muted" : "size-4 text-text-muted"} />
      </button>
      {open && (
        <form
          className="mt-3 flex flex-wrap items-end gap-3 rounded-md border border-line-default bg-bg-surface p-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (version) {
              onApply({ repo, version });
              setOpen(false);
            }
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
          <button type="submit" className="type-body-small h-10 rounded-md bg-accent-default px-4 font-medium text-text-on-accent hover:bg-accent-hover active:bg-accent-pressed">
            Show changes
          </button>
        </form>
      )}
    </div>
  );
}
