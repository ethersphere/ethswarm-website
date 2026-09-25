// Makes the static export work wherever it is served from: a root (ethswarm.org,
// *.bzz.link, *.eth.limo) or a Swarm node / gateway path (localhost:1633/bzz/<hash>/).
//
// Every page gets <base href> pointing at the site root, relative to itself
// ("../../" on /blog/events/), so site paths written without a leading slash resolve
// correctly under any prefix, with no JavaScript. Next's own "/_next/…" tags lose their
// leading slash, and its script loader is told the same through the
// TURBOPACK_CHUNK_BASE_PATH override it reads.
//
// 404.html is served by Swarm for ANY unknown path, so its depth is unknown: it works out
// the site root from the address at runtime instead.
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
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

let pages = 0;
for (const file of walk(OUT)) {
  const rel = relative(OUT, file).split("\\").join("/");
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
    const depth = rel.split("/").length - 1; // "blog/events/index.html" → 2
    head = `<base href="${depth ? "../".repeat(depth) : "./"}"><script>${CHUNK_BASE}</script>`;
  }
  if (!/<head>/.test(html)) throw new Error(`${rel}: no <head>`);
  html = html.replace("<head>", `<head>${head}`);
  writeFileSync(file, html);
  pages++;
}
console.log(`Relative paths: ${pages} pages get a <base> at the site root.`);
