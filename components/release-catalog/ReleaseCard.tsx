import { REPO_INFO, type Release } from "@/lib/releases/types";
import { Highlight } from "./Highlight";

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export function formatReleaseDate(date: string) {
  return dateFormat.format(new Date(`${date}T00:00:00Z`));
}

export function BreakingPill() {
  return (
    <span className="type-caption tracking-[0.0375rem] text-text-secondary uppercase">Breaking</span>
  );
}

export function ReleaseCard({ release, term, showRepo = false }: { release: Release; term: string; showRepo?: boolean }) {
  return (
    <article className="rounded-md border border-line-default bg-bg-surface p-4">
      {showRepo && (
        <p className="type-label mb-2 text-text-muted">{REPO_INFO[release.repo].label.toUpperCase()}</p>
      )}
      <h3 className="flex flex-wrap items-center gap-2">
        <span className="type-action text-text-primary">
          <Highlight text={release.version} term={term} />
        </span>
        {release.breaking && <BreakingPill />}
      </h3>
      <p className="type-caption text-text-muted">
        <time dateTime={release.date}>{formatReleaseDate(release.date)}</time>
      </p>
      <ul className="type-body-small mt-2 list-disc space-y-0.5 pl-4 text-text-secondary marker:text-text-muted">
        {release.bullets.map((bullet, i) => (
          <li key={i}>
            <Highlight text={bullet} term={term} />
          </li>
        ))}
      </ul>
      <a href={release.link} target="_blank" rel="noopener noreferrer" className="type-body-small mt-2 text-accent-default inline-block hover:underline">
        GitHub →
      </a>
    </article>
  );
}
