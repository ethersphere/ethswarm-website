/*
 * How posts are split across list pages.
 *
 * /blog/ follows the Hugo blog's home: featured post, 4 newest posts that are neither
 * Development updates nor featured, the two secondary featured posts, the 4 newest
 * Development updates, then the next 8 non-Development-update posts.
 * /blog/page/<n>/ lists every post not shown on /blog/, newest first. Categories are grids.
 */
import type { PostSummary } from "./types";

export const PAGE_SIZE = 16;

export type LatestFirstPage = {
  featured: PostSummary;
  row: PostSummary[];
  pair: PostSummary[];
  devUpdates: PostSummary[];
  more: PostSummary[];
};

const isDev = (p: PostSummary) => p.categories.includes("Development updates");

export function latestFirstPage(posts: PostSummary[], featured: PostSummary, secondary: PostSummary[]): LatestFirstPage {
  const pinned = new Set([featured.path, ...secondary.map((p) => p.path)]);
  const other = posts.filter((p) => !isDev(p) && !pinned.has(p.path));
  return {
    featured,
    row: other.slice(0, 4),
    pair: secondary,
    devUpdates: posts.filter(isDev).slice(0, 4),
    more: other.slice(4, 12),
  };
}

/** Posts for /blog/page/<n>/: everything not on /blog/, newest first. */
export function latestRest(posts: PostSummary[], first: LatestFirstPage): PostSummary[] {
  const shown = new Set([first.featured, ...first.row, ...first.pair, ...first.devUpdates, ...first.more].map((p) => p.path));
  return posts.filter((p) => !shown.has(p.path));
}

export function latestPageCount(rest: number): number {
  return 1 + Math.ceil(rest / PAGE_SIZE);
}

/** Latest page n >= 2. */
export function latestPage(rest: PostSummary[], n: number): PostSummary[] {
  return rest.slice((n - 2) * PAGE_SIZE, (n - 1) * PAGE_SIZE);
}

export function gridPageCount(total: number): number {
  return Math.max(1, Math.ceil(total / PAGE_SIZE));
}

export function gridPage(posts: PostSummary[], n: number): PostSummary[] {
  return posts.slice((n - 1) * PAGE_SIZE, n * PAGE_SIZE);
}
