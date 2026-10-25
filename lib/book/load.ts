/*
 * Build-time loader for The Book of Swarm read online (content/book/book.json, written by
 * scripts/import-book.mjs from the book's HTML build). Only import this from getStaticProps /
 * getStaticPaths.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { sitePath } from "@/lib/site-path";

export { BOOK_PATH, bookPath } from "./paths";

export type BookGroup = "front" | "I" | "II" | "III" | "back";
export type BookTocEntry = { level: 2 | 3; id: string; text: string };
/** One page of the book: a chapter, the part II introduction, or front and back matter. */
export type BookPage = { slug: string; group: BookGroup; part: string | null; number: string; title: string; html: string; toc: BookTocEntry[] };
/** A page as the contents list it: no body. */
export type BookEntry = Omit<BookPage, "html">;

let cache: BookPage[] | null = null;
function pages(): BookPage[] {
  // kept for the build; the dev server reads the file again, so a re-import shows at once
  if (cache && process.env.NODE_ENV === "production") return cache;
  const raw = JSON.parse(readFileSync(join(process.cwd(), "content/book/book.json"), "utf8")) as { pages: BookPage[] };
  if (!Array.isArray(raw.pages) || raw.pages.length === 0) throw new Error("content/book/book.json: no pages");
  for (const p of raw.pages) if (!p.slug || !p.title || typeof p.html !== "string") throw new Error(`content/book/book.json: page ${p.slug || "?"} is missing slug, title or html`);
  cache = raw.pages;
  return cache;
}

const entry = ({ slug, group, part, number, title, toc }: BookPage): BookEntry => ({ slug, group, part, number, title, toc });

export const bookContents = (): BookEntry[] => pages().map(entry);

/** A page with its site paths written to work under a Swarm node or gateway path too (lib/site-path.ts). */
export function bookPage(slug: string): { page: BookPage; prev: BookEntry | null; next: BookEntry | null } | null {
  const all = pages();
  const i = all.findIndex((p) => p.slug === slug);
  if (i < 0) return null;
  const page = all[i];
  const html = page.html.replace(/\s(src|href)="(\/(?!\/)[^"]*)"/g, (_, attr: string, target: string) => ` ${attr}="${sitePath(target)}"`);
  return { page: { ...page, html }, prev: all[i - 1] ? entry(all[i - 1]) : null, next: all[i + 1] ? entry(all[i + 1]) : null };
}
