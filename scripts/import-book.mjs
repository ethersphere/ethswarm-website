#!/usr/bin/env node
/*
 * The Book of Swarm, read online: imports the HTML build of the book (ethersphere/the-book-of-swarm,
 * branch html-build, "dist 2.zip": make4ht output of the 2024 printed edition) into
 * content/book/book.json and public/book-of-swarm/fig/. Run it again when the book changes:
 *
 *   node scripts/import-book.mjs <path to the unpacked dist/ folder>
 *
 * What it does, page by page:
 * - draws every formula once, as SVG (MathJax 3, dev dependency), so a reader's browser loads no
 *   script and the pages work on Swarm with no internet behind the gateway;
 * - keeps the reading content only: no make4ht navigation, sidebar, search or theme toggle;
 * - turns the font classes tex4ht uses for emphasis into tags (italic, bold, code, small caps);
 * - moves headings down one level (the chapter title is the page's h1), keeps their ids;
 * - points links at the site's pages (/book-of-swarm/<chapter>/#id) and figures at
 *   /book-of-swarm/fig/, each figure a link to itself so it can be opened full size.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { mathjax } from "mathjax-full/js/mathjax.js";
import { TeX } from "mathjax-full/js/input/tex.js";
import { SVG } from "mathjax-full/js/output/svg.js";
import { liteAdaptor } from "mathjax-full/js/adaptors/liteAdaptor.js";
import { RegisterHTMLHandler } from "mathjax-full/js/handlers/html.js";
import { AllPackages } from "mathjax-full/js/input/tex/AllPackages.js";
import { AssistiveMmlHandler } from "mathjax-full/js/a11y/assistive-mml.js";

const dist = process.argv[2];
if (!dist || !existsSync(join(dist, "Network.html"))) {
  console.error("usage: node scripts/import-book.mjs <unpacked dist/ folder of the book's HTML build>");
  process.exit(1);
}
const ROOT = new URL("..", import.meta.url).pathname;
const BASE = "/book-of-swarm/";

/* The pages read online, in book order. Parts I and III hold only a list of chapters, so they are
   group headings in the contents, not pages; Contents, List of Figures and the title page are
   replaced by the book's own index page. */
const PAGES = [
  { file: "Prolegomena.html", slug: "prolegomena", group: "front" },
  { file: "Acknowledgments.html", slug: "acknowledgments", group: "front" },
  { file: "Theevolution.html", slug: "the-evolution", group: "I", part: "Prelude" },
  { file: "Designandarchitecture.html", slug: "design-and-architecture", group: "II", part: "Design and architecture" },
  { file: "Network.html", slug: "network", group: "II" },
  { file: "Incentives.html", slug: "incentives", group: "II" },
  { file: "BuildingontheDISC.html", slug: "building-on-the-disc", group: "II" },
  { file: "Persistence.html", slug: "persistence", group: "II" },
  { file: "Developerinterface.html", slug: "developer-interface", group: "II" },
  { file: "glossarytitle.html", slug: "glossary", group: "III", part: "Indexes" },
  { file: "glossarytitle2.html", slug: "acronyms", group: "III" },
  { file: "bibliography.html", slug: "bibliography", group: "back" },
  { file: "glossarytitle1.html", slug: "subject-index", group: "back" },
];
const pageFor = new Map(PAGES.map((p) => [p.file, p.slug]));

// MathJax: TeX in, SVG out, with hidden MathML for screen readers. The glyphs are drawn once per
// page in one hidden <svg> (the "global" font cache) that every formula on the page points to.
const adaptor = liteAdaptor();
AssistiveMmlHandler(RegisterHTMLHandler(adaptor));
/* The book's own macros (main.tex), for MathJax. */
const MACROS = {
  defeq: "\\overset{\\tiny\\textrm{def}}{=}",
  xor: "\\veebar",
  idx: ["\\texttt{[}#1\\texttt{]}", 1],
  concat: "\\operatorname{\\oplus}",
  Concat: "\\mathop{\\bigoplus}\\limits",
  rangedel: "\\mathrel{:}",
  PO: "\\mathit{PO}",
  Keys: "\\mathcal{K}",
  nil: "\\varnothing",
  textsc: ["\\textrm{#1}", 1],
};
/* MathJax draws \overline{\Huge x} with the bar far above the letter (an overline over a huge
   letter is misplaced): a bar accent on the huge letter draws it as the printed book does. */
const fixTex = (source) => source.replace(/\\overline\s*\{\\Huge\s*([^{}]+?)\s*\}/g, "{\\Huge\\bar{$1}}");

const typeset = (source, prefix) => {
  source = fixTex(source);
  const svg = new SVG({ fontCache: "global" });
  const doc = mathjax.document(source, {
    InputJax: new TeX({ packages: AllPackages, inlineMath: [["\\(", "\\)"]], displayMath: [["\\[", "\\]"]], processEnvironments: true, macros: MACROS }),
    OutputJax: svg,
  });
  doc.render();
  // MathJax appends the cache at the end of <body>, past the content: take it out and keep it
  let html = adaptor.outerHTML(adaptor.root(doc.document));
  const cache = html.match(/<svg[^>]*id="MJX-SVG-global-cache"[^>]*>[\s\S]*?<\/svg>/)?.[0] ?? "";
  html = html.replace(cache, "");
  // ids per page, so two pages' caches never clash if they ever share a document
  const scope = (h) => h.replace(/MJX-/g, `MJX-${prefix}-`);
  return { html: scope(html), glyphs: scope(cache).replace(/^<svg /, '<svg aria-hidden="true" ') };
};

const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#x00A0;/g, " ").replace(/\s+/g, " ").trim();

/* tex4ht marks emphasis with font classes: lmri/futri italic, lmbx/futb bold, lmtt mono, lmcsc small caps. */
const FONT = [
  [/lmri|futri|lmssi/, "em"],
  [/lmbx|futb/, "strong"],
  [/lmtt/, "code"],
  [/lmcsc/, "span class=\"sc\""],
];
function fonts(html) {
  // innermost first: a font span holds no other span except MathJax's, which are left alone
  let prev;
  do {
    prev = html;
    html = html.replace(/<span class=['"]((?:ec|t1|ts1|fut|pzc|lm)[a-z0-9-]*)['"]>((?:(?!<span[\s>]|<\/span>)[\s\S])*)<\/span>/g, (_, cls, inner) => {
      const hit = FONT.find(([re]) => re.test(cls));
      if (!hit) return inner;
      const tag = hit[1].split(" ")[0];
      return `<${hit[1]}>${inner}</${tag}>`;
    });
  } while (html !== prev);
  return html;
}

function links(html, slug) {
  const here = `${BASE}${slug}/`;
  return html
    .replace(/\shref=(['"])([^'"]*)\1/g, (_, q, href) => {
      if (/^(https?:|mailto:)/.test(href)) return ` href="${href}"`;
      if (href.startsWith("#")) return ` href="${here}${href}"`;
      const [file, hash] = href.split("#");
      const target = pageFor.get(basename(file));
      const path = target ? `${BASE}${target}/` : BASE;
      return ` href="${path}${hash && target ? `#${hash}` : ""}"`;
    })
    .replace(/\ssrc=(['"])([^'"]*)\1/g, (_, q, src) => ` src="${BASE}fig/${basename(src)}" loading="lazy"`)
    // every figure opens full size: in a viewer on the page (pages/book-of-swarm/[chapter].tsx), or without
    // JavaScript in a new tab
    .replace(/<img ([^>]*?)src="([^"]+)"([^>]*)\/?>/g, '<a class="book-zoom" href="$2" target="_blank" rel="noopener"><img $1src="$2"$3 /></a>');
}

function clean(html) {
  return (
    html
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<div class=["']crosslinks["']>[\s\S]*?<\/div>/g, "")
      .replace(/<div class=["']chapterTOCS["']>[\s\S]*?<\/div>\s*<\/div>/g, "")
      // headings one level down: the chapter title is the page's h1
      .replace(/<(\/?)h([3-6])\b/g, (_, slash, n) => `<${slash}h${Number(n) - 1}`)
      .replace(/<span class=["']titlemark["']>([^<]*)<\/span>/g, (_, n) => `<span class="book-num">${n.trim()}</span> `)
      // the empty anchors tex4ht drops beside every heading and figure stay: other pages link to them
      .replace(/\sclass=["'](noindent|indent|description|enumerate-enumitem[^"']*|labelled-list|itemize\d?|td\d+|tabular|hline|float|book-figure|center|minipage|table|longtable|likesectionHead|sectionHead|subsectionHead|subsubsectionHead)["']/g, "")
      .replace(/<img alt=["']\[Picture\]["']/g, '<img alt=""')
      .replace(/[ \t]+/g, " ")
      .replace(/\n\s*\n+/g, "\n")
      .trim()
  );
}

const out = { source: "ethersphere/the-book-of-swarm, branch html-build, dist 2.zip (24 Jan 2026), the 2024 printed edition", pages: [] };
const figures = new Set();
for (const page of PAGES) {
  const raw = readFileSync(join(dist, page.file), "utf8");
  const { html, glyphs } = typeset(raw, page.slug);
  const main = html.slice(html.indexOf('class="content-wrapper"'));
  const body = main.slice(main.indexOf(">") + 1, main.lastIndexOf("</main>"));
  // the page title: the chapter or part heading, which the page shows as its h1
  const head = body.match(/<h([12]) class=['"](?:chapterHead|partHead|likechapterHead)['"][^>]*>([\s\S]*?)<\/h\1>/);
  const titleHtml = head ? head[2] : "";
  const number = (titleHtml.match(/<span class=['"]titlemark['"]>([^<]*)<\/span>/)?.[1] ?? "").replace(/\s+/g, " ").trim();
  const title = text(titleHtml.replace(/<span class=['"]titlemark['"]>[^<]*<\/span>/, ""));
  // the title moves to the masthead; its anchor stays, as other pages link to a chapter's start (#network)
  const anchor = head?.[0].match(/\sid=["']([^"']+)["']/)?.[1];
  let content = head ? body.replace(head[0], anchor ? `<span id="${anchor}"></span>` : "") : body;
  content = content.replace(/<p class=["']noindent["']><a id=["']tail[^"']*["']><\/a>\s*<\/p>/, "");
  content = clean(links(fonts(content), page.slug)).replace(/<\/div>\s*$/, "");
  for (const m of content.matchAll(/src="\/book-of-swarm\/fig\/([^"]+)"/g)) figures.add(m[1]);
  const toc = [...content.matchAll(/<h([23]) [^>]*id=['"]([^'"]+)['"][^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => ({ level: Number(m[1]), id: m[2], text: text(m[3]) }));
  const errors = (content.match(/data-mml-node="merror"/g) ?? []).length;
  if (errors) console.warn(`  ${page.slug}: ${errors} formula(s) MathJax could not read`);
  out.pages.push({ slug: page.slug, group: page.group, part: page.part ?? null, number, title, html: glyphs + content, toc });
  console.log(`${page.slug.padEnd(24)} ${number.padEnd(10)} ${title.slice(0, 40).padEnd(40)} ${String(content.length).padStart(7)} chars, ${toc.length} sections`);
}

mkdirSync(join(ROOT, "content/book"), { recursive: true });
writeFileSync(join(ROOT, "content/book/book.json"), JSON.stringify(out, null, 1) + "\n");
const figDir = join(ROOT, "public/book-of-swarm/fig");
mkdirSync(figDir, { recursive: true });
const sources = new Map([...readdirSync(join(dist, "fig")).map((f) => [f, join(dist, "fig", f)]), ...readdirSync(dist).filter((f) => f.endsWith(".svg")).map((f) => [f, join(dist, f)])]);
let copied = 0;
for (const name of figures) {
  const src = sources.get(name);
  if (!src) { console.warn(`missing figure: ${name}`); continue; }
  copyFileSync(src, join(figDir, name));
  copied++;
}
console.log(`${out.pages.length} pages, ${copied} figures → content/book/book.json, public/book-of-swarm/fig/`);
