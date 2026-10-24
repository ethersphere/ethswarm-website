/*
 * Site search index (Pagefind): read the built pages in out/ and write the index to
 * out/pagefind/, where /search/ loads it in the browser. Static files only, so it works at a
 * root and under /bzz/<hash>/ alike. Only the pages' index.html files are read (not the
 * no-slash copies relativize-build.mjs writes, which would give every page twice); which
 * pages and which part of each is indexed is set by data-pagefind-body (Layout.tsx).
 *
 * The index is also copied to public/pagefind/ (git-ignored), so the dev server can serve
 * the last built index; the next build replaces it.
 */
import { execFileSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";

// The package's own runner (it picks the binary for this platform from @pagefind/*).
const bin = "node_modules/pagefind/lib/runner/bin.cjs";
execFileSync(process.execPath, [bin, "--site", "out", "--glob", "**/index.html", "--output-subdir", "pagefind"], { stdio: "inherit" });

rmSync("public/pagefind", { recursive: true, force: true });
cpSync("out/pagefind", "public/pagefind", { recursive: true });
