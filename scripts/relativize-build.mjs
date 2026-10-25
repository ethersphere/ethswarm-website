// Makes the static export work wherever it is served from: a root (ethswarm.org,
// *.bzz.link, *.eth.limo) or a Swarm node / gateway path (localhost:1633/bzz/<hash>/).
//
// Every page gets <base href> pointing at the site root, relative to itself
// ("../../" on /blog/events/), so site paths written without a leading slash resolve
// correctly under any prefix, with no JavaScript. Next's own "/_next/…" tags lose their
// leading slash, and its script loader is told the same through the
// TURBOPACK_CHUNK_BASE_PATH override it reads.
//
// Each folder page (blog/index.html) also gets a twin file (blog.html) with its own <base>:
// Bee serves "blog.html" for "/blog", so an address typed or linked WITHOUT the trailing
// slash works on gateways that don't redirect it (*.bzz.link). Our own links always carry
// the slash (lib/site-path.ts).
//
// 404.html is served by Swarm for ANY unknown path, so its depth is unknown: it works out
// the site root from the address at runtime instead.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = "out";
// Must match how the chunk <script src> attributes are written ("_next/…"): the loader
// recognises already-loaded chunks by that exact text, and waits forever otherwise.
// Relative, so new chunks resolve against <base> too.
const CHUNK_BASE = `self.TURBOPACK_CHUNK_BASE_PATH="_next/";`;
const RUNTIME_BASE =
  `(function(){var m=location.pathname.match(/^\\/bzz\\/[^/]+\\//);` +
  `document.write('<base href="'+(m?m[0]:"/")+'">')})();`;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (name.endsWith(".html")) yield path;
  }
}

const baseFor = (rel) => {
  const depth = rel.split("/").length - 1; // "blog/events/index.html" → 2
  return depth ? "../".repeat(depth) : "./";
};

let pages = 0;
let twins = 0;
for (const file of [...walk(OUT)]) {
  const rel = relative(OUT, file).split("\\").join("/");
  // The Inside Swarm animations are standalone files shown in a frame, not Next pages:
  // their links are relative to themselves, so they get no <base>.
  if (rel.startsWith("animations/")) continue;
  let html = readFileSync(file, "utf8");
  if (html.includes("TURBOPACK_CHUNK_BASE_PATH")) continue; // already processed

  // Next's own tags and asset paths: no leading slash (they resolve against <base>).
  html = html.replace(/(\s(?:href|src)=")\/_next\//g, "$1_next/");
  // Next's font preconnect hint points at "/"; fonts are self-hosted, so it has no use.
  html = html.replace(/<link data-next-font="[^"]*" rel="preconnect" href="\/"[^>]*\/>/g, "");

  let head;
  if (rel === "404.html") {
    head = `<script>${RUNTIME_BASE}${CHUNK_BASE}</script>`;
  } else {
    head = `<base href="${baseFor(rel)}"><script>${CHUNK_BASE}</script>`;
  }
  if (!/<head>/.test(html)) throw new Error(`${rel}: no <head>`);
  writeFileSync(file, html.replace("<head>", `<head>${head}`));
  pages++;

  if (rel.endsWith("/index.html") && rel !== "404/index.html") { // 404.html is the error page
    const twin = `${rel.slice(0, -"/index.html".length)}.html`; // "blog/events.html"
    if (existsSync(join(OUT, twin))) throw new Error(`${twin} already exists`);
    const twinHead = `<base href="${baseFor(twin)}"><script>${CHUNK_BASE}</script>`;
    writeFileSync(join(OUT, twin), html.replace("<head>", `<head>${twinHead}`));
    twins++;
  }
}
console.log(`Relative paths: ${pages} pages get a <base> at the site root, ${twins} also a no-slash copy.`);
