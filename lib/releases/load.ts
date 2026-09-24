/*
 * Build-time loader for content/releases.json. Every entry is checked; a bad entry
 * fails the build with its position and the field at fault, so broken data never ships.
 * Only import this from getStaticProps.
 */
import raw from "@/content/releases.json";
import { AUDIENCES, compareReleases, isRepo, type Release } from "./types";

function fail(index: number, message: string): never {
  throw new Error(`content/releases.json entry ${index}: ${message}`);
}

function validate(entry: unknown, index: number): Release {
  if (typeof entry !== "object" || entry === null) fail(index, "not an object");
  const e = entry as Record<string, unknown>;

  if (typeof e.repo !== "string" || !isRepo(e.repo)) fail(index, `unknown repo "${String(e.repo)}"`);
  if (typeof e.version !== "string" || !/^v\d+\.\d+\.\d+/.test(e.version)) fail(index, `bad version "${String(e.version)}"`);
  if (typeof e.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(e.date) || Number.isNaN(Date.parse(e.date)))
    fail(index, `bad date "${String(e.date)}"`);
  if (!Array.isArray(e.bullets) || e.bullets.some((b) => typeof b !== "string" || b.trim() === ""))
    fail(index, "bullets must be non-empty strings");
  if (typeof e.link !== "string" || !e.link.startsWith(`https://github.com/ethersphere/${e.repo}/releases/tag/`))
    fail(index, `link does not point at the ${e.repo} release: "${String(e.link)}"`);
  if (typeof e.breaking !== "boolean") fail(index, "breaking must be true or false");
  if (typeof e.audience !== "string" || !(AUDIENCES as readonly string[]).includes(e.audience))
    fail(index, `unknown audience "${String(e.audience)}"`);

  return e as unknown as Release;
}

export function loadReleases(): Release[] {
  const releases = (raw as unknown[]).map(validate);

  const seen = new Set<string>();
  releases.forEach((r, i) => {
    const key = `${r.repo}@${r.version}`;
    if (seen.has(key)) fail(i, `duplicate release ${key}`);
    seen.add(key);
  });

  return releases.sort(compareReleases);
}
