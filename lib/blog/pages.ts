/*
 * How posts are split across the blog's list pages (blog frames 7595:698 and 7595:1129).
 *
 * /blog/ shows the featured post, the three newest posts that are neither featured nor
 * part of a series ("Recent"), and the five newest of each series.
 * /blog/<category>/ opens with the category's newest post ("Latest"), then its three
 * newest posts outside the series, then the twelve newest of each series it holds.
 * The frames show no way into the rest of the archive, so the numbered pages stay for
 * now: /blog/page/<n>/ and /blog/<category>/page/<n>/ list every post not shown as a row
 * on the first page, newest first.
 */
import { SERIES, type PostSummary, type SeriesKey } from "./types";

export const PAGE_SIZE = 16;
/** The rows a first page lists before the pages: at least five (Gasper, 5 Nov). */
export const FIRST_ROWS = 5;
export const INDEX_STRAND = 5;
export const CATEGORY_STRAND = 12;

export type Strand = { key: SeriesKey; posts: PostSummary[] };

/**
 * The first rows of a list: the newest posts minus `skip`. A category view leaves the series out (they
 * have their own block there); the blog's All view lists every post in date order (Gasper, 5 Nov:
 * with the series left out, Recent ran from October straight to August).
 */
export function firstRows(posts: PostSummary[], skip?: PostSummary, { series = false } = {}): PostSummary[] {
  return posts.filter((p) => (series || !p.series) && p.path !== skip?.path).slice(0, FIRST_ROWS);
}

/** Series present in `posts`, in the order of SERIES, each cut to `size`. */
export function strands(posts: PostSummary[], size: number): Strand[] {
  return SERIES.map((series) => ({ key: series.key, posts: posts.filter((p) => p.series?.key === series.key).slice(0, size) })).filter(
    (strand) => strand.posts.length > 0,
  );
}

/**
 * A category view lists the strand that shares the page's name first (Andrea, #74): on Development
 * updates, Monthly development update before State of the network. The rest keep the SERIES order.
 */
export function nameFirst(list: Strand[], category: string | undefined): Strand[] {
  if (!category) return list;
  const word = (key: Strand["key"]) => SERIES.find((s) => s.key === key)!.name.split(" ")[0].toLowerCase();
  const own = (strand: Strand) => category.toLowerCase().includes(word(strand.key));
  return [...list.filter(own), ...list.filter((strand) => !own(strand))];
}

/** Everything a first page does not show as a row, for the numbered pages. */
export function rest(posts: PostSummary[], shown: PostSummary[]): PostSummary[] {
  const paths = new Set(shown.map((p) => p.path));
  return posts.filter((p) => !paths.has(p.path));
}

export function pageCount(restLength: number): number {
  return 1 + Math.ceil(restLength / PAGE_SIZE);
}

/** Page n >= 2 of a list. */
export function pageOf(restPosts: PostSummary[], n: number): PostSummary[] {
  return restPosts.slice((n - 2) * PAGE_SIZE, (n - 1) * PAGE_SIZE);
}
