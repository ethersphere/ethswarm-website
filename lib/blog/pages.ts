/*
 * How posts are split across list pages. The first "Latest" page follows the
 * wireframe (1 featured + 4 + 2 + 8 = 15 posts); every other list page is a grid.
 */
import type { PostSummary } from "./types";

export const LATEST_FIRST_PAGE = 15;
export const PAGE_SIZE = 16;

export function latestPageCount(total: number): number {
  return 1 + Math.max(0, Math.ceil((total - LATEST_FIRST_PAGE) / PAGE_SIZE));
}

/** Latest page n >= 2. */
export function latestPage(posts: PostSummary[], n: number): PostSummary[] {
  const start = LATEST_FIRST_PAGE + (n - 2) * PAGE_SIZE;
  return posts.slice(start, start + PAGE_SIZE);
}

export function gridPageCount(total: number): number {
  return Math.max(1, Math.ceil(total / PAGE_SIZE));
}

export function gridPage(posts: PostSummary[], n: number): PostSummary[] {
  return posts.slice((n - 1) * PAGE_SIZE, n * PAGE_SIZE);
}
