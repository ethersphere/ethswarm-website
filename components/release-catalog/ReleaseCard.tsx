import { ExternalLinkIcon } from "@/components/icons";
import { REPO_INFO, type Release } from "@/lib/releases/types";
import { cn } from "@/utils/cn";
import { Highlight } from "./Highlight";
import { REPO_STYLE } from "./repo-style";

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export function formatReleaseDate(date: string) {
  return dateFormat.format(new Date(`${date}T00:00:00Z`));
}

export function BreakingPill() {
  return <span className="type-caption ml-2.5 tracking-[0.0375rem] text-text-secondary uppercase">Breaking</span>;
}

/*
 * One release: a surface with the project's colour as a spine down its left edge, and
 * a link marker in the top right corner. `showRepo` adds the project badge (merged list).
 */
export function ReleaseCard({ release, term, showRepo = false }: { release: Release; term: string; showRepo?: boolean }) {
  const style = REPO_STYLE[release.repo];
  return (
    <article className={cn("relative bg-bg-surface transition-colors hover:bg-bg-surface-hover", showRepo ? "p-5" : "p-6")}>
      <span aria-hidden="true" className={cn("absolute inset-y-0 left-0 w-[3px]", style.bg)} />
      {showRepo && (
        <p className="mb-2">
          <span className={cn("type-caption border px-[7px] py-0.5 tracking-[0.0325rem]", style.text, style.border)}>
            {REPO_INFO[release.repo].label}
          </span>
        </p>
      )}
      <h3 className="pr-7">
        <span className="type-action text-text-primary">
          <Highlight text={release.version} term={term} />
        </span>
        {release.breaking && <BreakingPill />}
      </h3>
      <p className="type-caption mt-2 text-text-secondary">
        <time dateTime={release.date}>{formatReleaseDate(release.date)}</time>
      </p>
      <ul className="mt-2">
        {release.bullets.map((bullet, i) => (
          <li
            key={i}
            className="type-body-small relative mb-1 pl-3.5 text-text-secondary before:absolute before:left-0 before:content-['•']"
          >
            <Highlight text={bullet} term={term} />
          </li>
        ))}
      </ul>
      <a
        href={release.link}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "absolute size-4 text-text-secondary opacity-80 hover:opacity-100",
          showRepo ? "top-5 right-5" : "top-6 right-6",
        )}
      >
        <ExternalLinkIcon className="size-4" />
        <span className="sr-only">
          {REPO_INFO[release.repo].label} {release.version} on GitHub
        </span>
      </a>
    </article>
  );
}
