/*
 * Build-time loader for the blog (content/blog/*.md, imported from the Hugo repo by
 * scripts/import-blog.py). Posts keep their TOML front matter between +++ lines.
 * A malformed post fails the build. Drafts and future-dated posts are left out.
 * Only import this from getStaticProps / getStaticPaths.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";
import { parse as parseToml } from "smol-toml";
import { CATEGORIES, type CategoryName, type Post, type PostSummary } from "./types";

const DIR = join(process.cwd(), "content/blog");
const FRONT = /^\+\+\+\n([\s\S]*?)\n\+\+\+\n/;
const NOW = new Date(process.env.BUILD_TIME ?? Date.now());

/* Hugo shortcodes used in posts: {{< admonition TYPE [ignored] >}}…{{< /admonition >}} and {{< youtube ID >}}. */
const ADMONITION_LABEL: Record<string, string> = { note: "Note", info: "Info", tip: "Tip", warning: "Warning", danger: "Danger" };

function shortcodes(markdown: string): string {
  return markdown
    .replace(/\{\{<\s*admonition\s+(\w+)[^>]*>\}\}/g, (_, type: string) => {
      const kind = type in ADMONITION_LABEL ? type : "note";
      return `<div class="admonition admonition-${kind}"><p class="admonition-label">${ADMONITION_LABEL[kind]}</p>\n\n`;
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

type Parsed = { summary: PostSummary; body: string; description: string };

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

  return {
    summary: { title: meta.title.trim(), date: date.toISOString(), excerpt, banner, categories, path: `/blog/${date.getUTCFullYear()}/${slug}/` },
    body,
    description,
  };
}

let cache: Parsed[] | null = null;

function all(): Parsed[] {
  if (!cache) {
    const parsed = readdirSync(DIR)
      .filter((f) => f.endsWith(".md"))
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

/** Newest first. */
export function listPosts(): PostSummary[] {
  return all().map((p) => p.summary);
}

export function getPost(path: string): Post | undefined {
  const found = all().find((p) => p.summary.path === path);
  if (!found) return undefined;
  const html = marked.parse(shortcodes(found.body), { async: false }) as string;
  return { ...found.summary, description: found.description, html };
}
