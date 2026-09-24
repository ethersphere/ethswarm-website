export const REPOS = ["bee", "bee-js", "swarm-cli"] as const;
export type Repo = (typeof REPOS)[number];

export const AUDIENCES = ["Everyone", "Developers", "Node operators"] as const;
export type Audience = (typeof AUDIENCES)[number];

export type Release = {
  repo: Repo;
  version: string;
  /** ISO date (YYYY-MM-DD); used for all sorting and comparison. */
  date: string;
  /** Curated summaries, not every line of the release note. */
  bullets: string[];
  link: string;
  breaking: boolean;
  /** Carried as data; the page does not filter on it. */
  audience: Audience;
};

export const REPO_INFO: Record<Repo, { label: string; description: string }> = {
  bee: { label: "bee", description: "core client" },
  "bee-js": { label: "bee-js", description: "JS/TS SDK" },
  "swarm-cli": { label: "swarm-cli", description: "command line" },
};

export function isRepo(value: string): value is Repo {
  return (REPOS as readonly string[]).includes(value);
}

function versionParts(version: string): number[] {
  return (version.match(/\d+/g) ?? []).slice(0, 3).map(Number);
}

/** Newest first: by date, then by version number (several releases can share a date). */
export function compareReleases(a: Release, b: Release): number {
  const byDate = b.date.localeCompare(a.date);
  if (byDate !== 0) return byDate;
  const [pa, pb] = [versionParts(a.version), versionParts(b.version)];
  for (let i = 0; i < 3; i++) if ((pb[i] ?? 0) !== (pa[i] ?? 0)) return (pb[i] ?? 0) - (pa[i] ?? 0);
  return a.repo.localeCompare(b.repo);
}

/** Releases of the same repo that came after the given version. */
export function releasesSince(releases: Release[], repo: Repo, version: string): Release[] {
  const ordered = releases.filter((r) => r.repo === repo).sort(compareReleases);
  const index = ordered.findIndex((r) => r.version === version);
  return index === -1 ? [] : ordered.slice(0, index);
}
