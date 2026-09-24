import type { Release, Repo } from "@/lib/releases/types";

export type SinceFilter = { repo: Repo; version: string };

export type Filters = {
  query: string;
  breakingOnly: boolean;
  since: SinceFilter | null;
  /** Mobile repo tabs; null = all repos. */
  repo: Repo | null;
};

export const NO_FILTERS: Filters = { query: "", breakingOnly: false, since: null, repo: null };

/** `sinceSet`: the releases newer than the chosen version, when a "since" filter is on. */
export function matches(release: Release, filters: Filters, sinceSet: Set<Release> | null): boolean {
  const query = filters.query.trim().toLowerCase();
  if (query && !`${release.version} ${release.bullets.join(" ")}`.toLowerCase().includes(query)) return false;
  if (filters.breakingOnly && !release.breaking) return false;
  if (sinceSet && !sinceSet.has(release)) return false;
  return true;
}

/* Filter state round-trips through the URL so any view can be shared as a link. */
export function filtersFromUrl(search: string): Filters {
  const params = new URLSearchParams(search);
  const sinceRepo = params.get("sinceRepo");
  const sinceVersion = params.get("sinceVersion");
  const repo = params.get("repos");
  const valid = (r: string | null): r is Repo => r === "bee" || r === "bee-js" || r === "swarm-cli";
  return {
    query: params.get("q") ?? "",
    breakingOnly: params.get("breaking") === "1",
    since: valid(sinceRepo) && sinceVersion ? { repo: sinceRepo, version: sinceVersion } : null,
    repo: valid(repo) ? repo : null,
  };
}

export function filtersToSearch(filters: Filters): string {
  const params = new URLSearchParams();
  if (filters.query) params.set("q", filters.query);
  if (filters.since) {
    params.set("sinceRepo", filters.since.repo);
    params.set("sinceVersion", filters.since.version);
  }
  if (filters.breakingOnly) params.set("breaking", "1");
  if (filters.repo) params.set("repos", filters.repo);
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}
