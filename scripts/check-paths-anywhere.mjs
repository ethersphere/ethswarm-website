// Checks that the built site works wherever it is served from: at a root
// (ethswarm.org, *.bzz.link, *.eth.limo) AND under a path such as
// localhost:1633/bzz/<hash>/ (a Swarm node or path gateway), with or without the
// trailing slash on a page address.
//
// For every page in out/, every href/src/srcset and CSS url() is resolved the way a
// browser would, once per mount. A reference that escapes the mount (an absolute
// "/…" path under /bzz/<hash>/) or points at a missing file is a failure.
// Adapted from crtahlin/git-swarm tests/viewer-links.sh, for a multi-page site.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = "out";
const MOUNTS = ["/", "/bzz/0000000000000000000000000000000000000000000000000000000000000000/"];
const ORIGIN = "http://site.test";

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield path;
  }
}

/** URL path of a built file, relative to the mount ("blog/index.html" → "blog/"). */
function pagePath(file) {
  const rel = relative(OUT, file).split("\\").join("/");
  return rel.endsWith("index.html") ? rel.slice(0, -"index.html".length) : rel;
}

/**
 * Does a site-relative path exist in out/? Mirrors how Bee resolves it: "x/" → x/index.html,
 * "x" → the file x or x.html. (A node redirects "x" to "x/"; gateways like *.bzz.link don't.)
 */
function exists(sitePath) {
  const clean = decodeURIComponent(sitePath.split("#")[0].split("?")[0]);
  const target = join(OUT, clean);
  if (clean === "" || clean.endsWith("/")) return existsSync(join(target, "index.html"));
  return (existsSync(target) && statSync(target).isFile()) || existsSync(`${target}.html`);
}

function refsIn(text, isCss) {
  const refs = [];
  if (isCss) {
    for (const m of text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) refs.push(m[1]);
    return refs;
  }
  for (const m of text.matchAll(/<(?!base\b)[a-z][^>]*?\s(?:href|src)="([^"]+)"/g)) refs.push(m[1]);
  for (const m of text.matchAll(/\ssrcset="([^"]+)"/g)) for (const part of m[1].split(",")) refs.push(part.trim().split(/\s+/)[0]);
  return refs;
}

// A bare "#id" resolves against <base> (the site root), not the page: it must carry its page.
const bareFragments = [];
const skip = (ref) => /^(#|mailto:|tel:|data:|javascript:)/.test(ref) || (/^[a-z]+:\/\//i.test(ref) && !ref.startsWith(ORIGIN)) || ref.startsWith("//");

const files = [...walk(OUT)].filter((f) => f.endsWith(".html") || f.endsWith(".css"));
const failures = new Map(); // kind → examples
const warnings = new Map();
/** A link to a page (not a file): no extension, or .html. */
const isPage = (sitePath) => !/\.[a-z0-9]+$/i.test(sitePath.split(/[?#]/)[0]) || /\.html$/i.test(sitePath);
let checked = 0;

for (const file of files) {
  const isCss = file.endsWith(".css");
  const text = readFileSync(file, "utf8");
  const all = [...new Set(refsIn(text, isCss))];
  if (!isCss && /<base href=/.test(text) || file.endsWith(`${OUT}/404.html`))
    for (const r of all) if (/^#./.test(r)) bareFragments.push(`${relative(OUT, file)} → ${r}`);
  const refs = all.filter((r) => !skip(r));
  for (const mount of MOUNTS) {
    const pageUrl = new URL(mount + pagePath(file), ORIGIN);
    // Resolve against <base href> as a browser does. 404.html sets its base at runtime
    // to the site root (it is served for any unknown path), so use the mount itself.
    const baseHref = isCss ? null : text.match(/<base href="([^"]+)"/)?.[1];
    const base = file.endsWith(`${OUT}/404.html`) ? new URL(mount, ORIGIN) : baseHref ? new URL(baseHref, pageUrl) : pageUrl;
    for (const ref of refs) {
      checked++;
      const url = new URL(ref, base);
      const where = mount === "/" ? "root" : "/bzz/<hash>/";
      const note = (map, kind) => map.set(kind, [...(map.get(kind) ?? []), `${relative(OUT, file)} → ${ref}`]);
      // Content bugs carried over from the old blog: a bare domain written without https://,
      // or an image the old blog is missing too. Real, but not a Swarm path problem.
      if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(ref) && !/\.(png|jpe?g|webp|gif|svg|ico|css|js|html|json|woff2?)$/i.test(ref)) {
        note(warnings, "broken link in post content (domain without https://)");
        continue;
      }
      if (!url.pathname.startsWith(mount)) note(failures, `${where}: escapes the mount (absolute path)`);
      else if (mount === "/" && isPage(url.pathname) && !url.pathname.endsWith("/") && !url.pathname.endsWith(".html"))
        note(failures, "page link without trailing slash (use lib/site-path.ts)");
      else if (!exists(url.pathname.slice(mount.length))) {
        if (isPage(url.pathname)) note(warnings, `${where}: page not built yet (or broken link in content)`);
        else if (url.pathname.slice(mount.length).startsWith("uploads/")) note(warnings, "image missing in post content");
        else note(failures, `${where}: missing file`);
      }
    }
  }
}

// Every folder page needs its no-slash copy (scripts/relativize-build.mjs), so "/blog"
// works on gateways that don't redirect it to "/blog/".
for (const file of walk(OUT)) {
  const rel = relative(OUT, file).split("\\").join("/");
  if (rel.endsWith("/index.html") && rel !== "404/index.html" && !existsSync(join(OUT, `${rel.slice(0, -"/index.html".length)}.html`)))
    failures.set("folder page without its no-slash copy", [...(failures.get("folder page without its no-slash copy") ?? []), rel]);
}

if (bareFragments.length) failures.set("bare #fragment link (use sitePath(\"/page/#id\"))", bareFragments);

for (const [kind, list] of warnings) {
  const unique = [...new Set(list.map((l) => l.split(" → ")[1]))];
  console.warn(`Warning, ${kind}: ${unique.length} distinct link(s), e.g. ${unique.slice(0, 4).join(", ")}`);
}
if (failures.size) {
  console.error(`Paths that break when served from a Swarm node or gateway path (${files.length} files, ${checked} references):`);
  for (const [kind, list] of failures) {
    console.error(`\n  ${kind}: ${list.length}`);
    for (const example of [...new Set(list)].slice(0, 5)) console.error(`    ${example}`);
  }
  process.exit(1);
}
console.log(`Paths: all ${checked} references work at a root and under /bzz/<hash>/ (${files.length} files).`);
