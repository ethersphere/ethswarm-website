import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import type { APIRequestContext } from "@playwright/test";

/*
 * Reads every page of the site over HTTP, the way a visitor's browser would resolve it:
 * each href/src against the page's <base href> (the site root, see relativize-build.mjs),
 * then against the page URL. Pages are found by following links from the home page,
 * plus every page in out/ when there is one, so a page nothing links to is read too.
 */

export type Ref = { page: string; url: string; raw: string; tag: string };
export type Problem = { page: string; link: string; problem: string };

const TAG = /<(a|link|img|script|source|iframe|video|audio)\b[^>]*>/gi;
const ATTR = /\s(href|src|srcset|poster)\s*=\s*"([^"]*)"/gi;
const BASE = /<base\s[^>]*href\s*=\s*"([^"]*)"/i;
const SKIP = /^(mailto:|tel:|javascript:|data:|blob:)/i;
const ASSET = /\.(css|js|mjs|json|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|txt|xml|pdf|mp4|webm)$/i;

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

/** Every href/src on one page, resolved to absolute URLs. Bare "#id" links are kept raw. */
export function refsOf(html: string, pageUrl: string): Ref[] {
  const base = new URL(decode(html.match(BASE)?.[1] ?? ""), pageUrl).href;
  const refs: Ref[] = [];
  for (const [tagHtml, tag] of html.matchAll(TAG)) {
    // A <link> that is a hint (preconnect, dns-prefetch) names an origin, not a file.
    if (tag.toLowerCase() === "link" && /rel="(preconnect|dns-prefetch)"/i.test(tagHtml)) continue;
    for (const [, attr, value] of tagHtml.matchAll(ATTR)) {
      const values = attr.toLowerCase() === "srcset" ? decode(value).split(",").map((s) => s.trim().split(/\s+/)[0]) : [decode(value).trim()];
      for (const raw of values) {
        if (!raw || SKIP.test(raw)) continue;
        let url: string;
        try {
          url = new URL(raw, base).href;
        } catch {
          url = raw;
        }
        refs.push({ page: pageUrl, url, raw, tag: tag.toLowerCase() });
      }
    }
  }
  return refs;
}

/** The pages in out/, as paths relative to the site root ("", "blog/", "vision/", …). */
export function builtPages(): string[] {
  if (!existsSync("out/index.html")) return [""];
  const pages: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (name === "_next") continue;
      if (statSync(path).isDirectory()) walk(path);
      else if (name === "index.html") pages.push(relative("out", dir).split(sep).join("/").replace(/(.)$/, "$1/"));
    }
  };
  walk("out");
  return pages.sort();
}

export const isPage = (url: URL) => !ASSET.test(url.pathname);

/** Runs `work` over `items`, `limit` at a time. */
export async function pool<T>(items: T[], limit: number, work: (item: T) => Promise<void>) {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) await work(items[next++]);
    }),
  );
}

export type Crawl = {
  pages: Map<string, string>; // url (no hash) → html
  status: Map<string, number>; // url (no hash) → status
  refs: Ref[];
};

/** Reads every page under `root` and the status of every same-site file they point at. */
export async function crawl(request: APIRequestContext, root: string): Promise<Crawl> {
  const pages = new Map<string, string>();
  const status = new Map<string, number>();
  const refs: Ref[] = [];
  const seen = new Set<string>();
  let queue = builtPages().map((p) => new URL(p, root).href);

  const visit = async (url: string) => {
    const page = isPage(new URL(url));
    const response = await request.fetch(url, { method: page ? "GET" : "HEAD", maxRedirects: 0, failOnStatusCode: false, timeout: 30_000 });
    status.set(url, response.status());
    if (!page || response.status() !== 200 || !(response.headers()["content-type"] ?? "").includes("text/html")) return;
    const html = await response.text();
    pages.set(url, html);
    for (const ref of refsOf(html, url)) {
      refs.push(ref);
      if (!ref.url.startsWith(root)) continue;
      const target = ref.url.split("#")[0];
      if (!seen.has(target)) {
        seen.add(target);
        queue.push(target);
      }
    }
  };

  queue.forEach((url) => seen.add(url));
  while (queue.length) {
    const batch = queue;
    queue = [];
    await pool(batch, 12, visit);
  }
  return { pages, status, refs };
}
