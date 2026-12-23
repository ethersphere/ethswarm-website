/*
 * Build-time loader for the blog (content/blog/*.md, imported from the Hugo repo by
 * scripts/import-blog.py). Posts keep their TOML front matter between +++ lines.
 * A malformed post fails the build. Drafts and future-dated posts are left out.
 * Only import this from getStaticProps / getStaticPaths.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked } from "marked";
import { parse as parseToml } from "smol-toml";
import { sitePath } from "@/lib/site-path";
import { CATEGORIES, SERIES, type CategoryName, type Post, type PostSummary, type TocEntry, type WatchLinks } from "./types";

const DIR = join(process.cwd(), "content/blog");
const FRONT = /^\+\+\+\n([\s\S]*?)\n\+\+\+\n/;
const NOW = new Date(process.env.BUILD_TIME ?? Date.now());

/* The written one-liners for the series rows (content/blog-notes.json), by file. */
const NOTES: Record<string, string> = JSON.parse(readFileSync(join(process.cwd(), "content/blog-notes.json"), "utf8")).notes;

/*
 * Hugo shortcodes used in posts: {{< admonition TYPE [ignored] >}}…{{< /admonition >}} and
 * {{< youtube ID >}}. The design has three callouts (danger, warning, info), told apart
 * by surface and rule weight; note and tip are drawn as info and keep their own label.
 */
const ADMONITION_LABEL: Record<string, string> = { note: "Note", info: "Info", tip: "Tip", warning: "Warning", danger: "Danger" };
const CALLOUT: Record<string, string> = { note: "info", info: "info", tip: "info", warning: "warning", danger: "danger" };
function shortcodes(markdown: string): string {
  return markdown
    .replace(/\{\{<\s*admonition\s+(\w+)[^>]*>\}\}/g, (_, type: string) => {
      const kind = type in ADMONITION_LABEL ? type : "note";
      return `<div class="callout trim-marks callout-${CALLOUT[kind]}"><p class="callout-label">${ADMONITION_LABEL[kind]}</p>\n\n`;
    })
    .replace(/\{\{<\s*\/admonition\s*>\}\}/g, "\n\n</div>")
    .replace(
      /\{\{<\s*youtube\s+([\w-]+)\s*>\}\}/g,
      (_, id: string) =>
        `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube video" loading="lazy" allowfullscreen></iframe></div>`,
    );
}

function plainText(markdown: string): string {
  return markdown
    .replace(/\{\{[<%][\s\S]*?[>%]\}\}/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#*_`>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

type Parsed = { file: string; summary: PostSummary; body: string; description: string; watch: WatchLinks | null };

function parseFile(file: string): Parsed | null {
  const where = `content/blog/${file}`;
  const text = readFileSync(join(DIR, file), "utf8");
  const match = text.match(FRONT);
  if (!match) throw new Error(`${where}: missing +++ front matter`);
  const meta = parseToml(match[1]) as Record<string, unknown>;

  if (meta.draft === true) return null;
  if (typeof meta.title !== "string" || !meta.title.trim()) throw new Error(`${where}: missing title`);
  const date = meta.date instanceof Date ? meta.date : new Date(String(meta.date));
  if (Number.isNaN(date.getTime())) throw new Error(`${where}: bad date`);
  if (date > NOW) return null;

  const rawCategories = Array.isArray(meta.categories) ? meta.categories.map((c) => String(c).trim()).filter(Boolean) : [];
  const categories = rawCategories.map((c) => {
    const known = CATEGORIES.find((k) => k.name === c);
    if (!known) throw new Error(`${where}: unknown category "${c}"`);
    return known.name as CategoryName;
  });

  const slug = typeof meta.slug === "string" ? meta.slug : file.replace(/\.md$/, "");
  const body = text.slice(match[0].length);
  const description = typeof meta.description === "string" ? meta.description.trim() : "";
  const excerpt = description || plainText(body).slice(0, 220);
  const banner = typeof meta.banner === "string" && meta.banner.trim() ? meta.banner.trim() : null;
  const title = meta.title.trim();
  const inSeries = SERIES.find((series) => series.match.test(title));
  const series = inSeries ? { key: inSeries.key, label: title.replace(inSeries.match, "").replace(/\s*[–—-]\s*Recap\s*$/i, "").trim() || title } : null;

  return {
    file,
    summary: { title, date: date.toISOString(), excerpt, note: NOTES[file] ?? null, banner, bannerOnPost: meta.banner_on_post !== false, categories, path: `/blog/${date.getUTCFullYear()}/${slug}/`, series },
    body,
    description,
    watch: watchLinks(meta, where),
  };
}

/* `watch_label = "Watch the recording:"` and `watch = [ { label = "YouTube", href = "https://…" } ]`: both or neither. */
function watchLinks(meta: Record<string, unknown>, where: string): WatchLinks | null {
  if (meta.watch === undefined && meta.watch_label === undefined) return null;
  const label = typeof meta.watch_label === "string" ? meta.watch_label.trim() : "";
  const links = Array.isArray(meta.watch) ? meta.watch : [];
  if (!label || links.length === 0) throw new Error(`${where}: watch_label and watch go together`);
  return {
    label,
    links: links.map((link) => {
      const { label: name, href } = (link ?? {}) as Record<string, unknown>;
      if (typeof name !== "string" || !name.trim() || typeof href !== "string" || !/^https:\/\//.test(href)) throw new Error(`${where}: each watch link needs a label and an https href`);
      return { label: name.trim(), href };
    }),
  };
}

// Cached for a production build only: the dev server must always see the current files
// (content/blog is rewritten by the import script while it runs).
const CACHE = process.env.NODE_ENV === "production";
let cache: Parsed[] | null = null;

function all(): Parsed[] {
  if (!cache || !CACHE) {
    const parsed = readdirSync(DIR)
      .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
      .map(parseFile)
      .filter((p): p is Parsed => p !== null)
      .sort((a, b) => b.summary.date.localeCompare(a.summary.date));
    const paths = new Set<string>();
    for (const p of parsed) {
      if (paths.has(p.summary.path)) throw new Error(`Two blog posts share ${p.summary.path}`);
      paths.add(p.summary.path);
    }
    cache = parsed;
  }
  return cache;
}

export type HomeSelection = { featured: PostSummary; secondary: [PostSummary, PostSummary] };

/*
 * Featured posts for /blog/, set in content/blog/_index.md exactly as on the Hugo blog:
 * featured, featured_secondary_first, featured_secondary_second = "posts/<file>.md".
 * A missing or unpublished file fails the build.
 */
export function homeSelection(): HomeSelection {
  const text = readFileSync(join(DIR, "_index.md"), "utf8").replace(/^\n+/, "");
  const match = text.match(FRONT);
  if (!match) throw new Error("content/blog/_index.md: missing +++ front matter");
  const meta = parseToml(match[1]) as Record<string, unknown>;
  const pick = (key: string): PostSummary => {
    const value = meta[key];
    if (typeof value !== "string") throw new Error(`content/blog/_index.md: missing ${key}`);
    const file = value.replace(/^posts\//, "");
    const post = all().find((p) => p.file === file);
    if (!post) throw new Error(`content/blog/_index.md: ${key} = "${value}" is not a published post`);
    return post.summary;
  };
  return { featured: pick("featured"), secondary: [pick("featured_secondary_first"), pick("featured_secondary_second")] };
}

/** Newest first. */
export function listPosts(): PostSummary[] {
  const posts = all();
  const files = new Set(posts.map((p) => p.file));
  const stray = Object.keys(NOTES).filter((file) => !files.has(file));
  if (stray.length) throw new Error(`content/blog-notes.json: no post ${stray.join(", ")}`);
  return posts.map((p) => p.summary);
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0" };

/** Heading HTML to plain text for "Jump to": React escapes it again, so entities must go. */
function decodeEntities(html: string): string {
  return html.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] === "#") {
      const n = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : Number(code.slice(1));
      return Number.isFinite(n) ? String.fromCodePoint(n) : match;
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

/*
 * A heading's id, by the Hugo blog's own rule (Goldmark's GitHub-style ids), so links
 * written for blog.ethswarm.org still land: lower case, each space a "-", letters, digits,
 * "-" and "_" kept, everything else dropped (" & " gives "--"); a repeat gets "-1", "-2".
 */
function headingId(text: string, used: Set<string>): string {
  const base = decodeEntities(text.replace(/<[^>]+>/g, "")).toLowerCase().replace(/\s/g, "-").replace(/[^\p{L}\p{N}\p{M}_-]/gu, "") || "section";
  let id = base;
  for (let n = 1; used.has(id); n++) id = `${base}-${n}`;
  used.add(id);
  return id;
}

/* Markdown to HTML, giving h2/h3 ids and collecting them for "Jump to" (as the Hugo blog did). */
function render(markdown: string, path: string): { html: string; toc: TocEntry[] } {
  const toc: TocEntry[] = [];
  const used = new Set<string>();
  const md = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        const text = inner.replace(/<[^>]+>/g, "").trim();
        const id = headingId(text, used);
        if (depth === 2 || depth === 3) toc.push({ id, text: decodeEntities(text), level: depth });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
    },
  });
  const html = (md.parse(shortcodes(markdown), { async: false }) as string)
    // Site paths written to work under a Swarm node or gateway path too (lib/site-path.ts).
    .replace(/\s(src|href)="(\/(?!\/)[^"]*)"/g, (_, attr: string, target: string) => ` ${attr}="${sitePath(target)}"`)
    // A bare "#id" would resolve against <base> (the site root): give it the post's path.
    .replace(/\shref="(#[^"]+)"/g, (_, hash: string) => ` href="${sitePath(`${path}${hash}`)}"`)
    // A link to a PDF opens in a new tab, as everywhere on the site (Gasper, 24 Oct).
    .replace(/<a href="([^"]+\.pdf(?:[?#][^"]*)?)"(?![^>]*\starget=)/gi, '<a href="$1" target="_blank" rel="noopener"');
  return { html, toc };
}

/* "Read more": posts sharing the first category, closest in date (like Hugo's related content). */
function relatedTo(post: PostSummary): PostSummary[] {
  const time = Date.parse(post.date);
  return listPosts()
    .filter((p) => p.path !== post.path && (post.categories.length === 0 || p.categories.includes(post.categories[0])))
    .sort((a, b) => Math.abs(Date.parse(a.date) - time) - Math.abs(Date.parse(b.date) - time))
    .slice(0, 3);
}

/* Posts open with their standfirst in italics; the masthead already shows it. */
function withoutStandfirst(body: string, description: string): string {
  const first = body.trimStart().split(/\n\s*\n/, 1)[0];
  const same = description && plainText(first) === plainText(description);
  return same ? body.trimStart().slice(first.length) : body;
}

/*
 * A dot band punctuates a post at a section boundary, never between paragraphs. With
 * three or more sections the body is cut once, before the section heading nearest its
 * middle; shorter posts stay whole.
 */
function inParts(html: string): string[] {
  const starts = [...html.matchAll(/<h2[\s>]/g)].map((m) => m.index!).filter((at) => at > 0);
  if (starts.length < 2) return [html];
  const cut = starts.reduce((best, at) => (Math.abs(at - html.length / 2) < Math.abs(best - html.length / 2) ? at : best));
  return [html.slice(0, cut), html.slice(cut)];
}

export function getPost(path: string): Post | undefined {
  const found = all().find((p) => p.summary.path === path);
  if (!found) return undefined;
  const { html, toc } = render(withoutStandfirst(found.body, found.description), found.summary.path);
  return { ...found.summary, description: found.description, watch: found.watch, html: inParts(html), toc, related: relatedTo(found.summary) };
}
