import { writeFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { crawl, isPage, type Problem } from "./crawl";
import { NOT_BUILT_YET } from "./known-gaps";

/*
 * Every link, image, script and stylesheet on every page points at something that
 * exists, on this site: the file answers 200 with no redirect, a page link ends in "/"
 * (CLAUDE.md, "Links and paths"), a "#id" link lands on a page that has that id, and
 * nothing climbs out of the site's path (which would break under /bzz/<hash>/).
 */
test("every link on the site leads somewhere", async ({ request, baseURL }, testInfo) => {
  test.setTimeout(15 * 60_000);
  const root = baseURL!;
  const origin = new URL(root).origin;
  const { pages, status, refs } = await crawl(request, root);
  const problems: Problem[] = [];
  const notBuilt = new Set<string>();
  const add = (page: string, link: string, problem: string) =>
    problems.push({ page: page.slice(root.length - 1) || "/", link, problem });

  // A page from out/ that nothing links to, and that the server doesn't have.
  const linked = new Set(refs.map((r) => r.url.split("#")[0]));
  for (const [url, code] of status) {
    if (code !== 200 && !linked.has(url)) add(url, url, `page answers ${code}`);
  }

  for (const ref of refs) {
    if (ref.raw.startsWith("#")) {
      add(ref.page, ref.raw, "bare #id link: with <base> at the site root it opens the home page");
      continue;
    }
    if (!ref.url.startsWith(origin)) continue;
    if (!ref.url.startsWith(root)) {
      add(ref.page, ref.raw, "leaves the site's path (breaks under /bzz/<hash>/)");
      continue;
    }
    const [target, hash] = ref.url.split("#");
    const code = status.get(target);
    const gap = NOT_BUILT_YET.find((p) => target.slice(root.length).startsWith(p));
    if (gap && code === 404) {
      notBuilt.add(gap);
      continue;
    }
    const url = new URL(target);
    // Vercel reads a last segment with a dot ("swarm-2.0/") as a file name and drops the
    // "/" (308), then serves the page's no-slash copy. Visitors land on it; let it pass.
    const dotted =
      code === 308 &&
      /\.[^/]*\/$/.test(url.pathname) &&
      (await request.fetch(target.replace(/\/$/, ""), { method: "HEAD", failOnStatusCode: false })).status() === 200;
    if (code !== 200 && !dotted) {
      add(ref.page, ref.raw, code && code >= 300 && code < 400 ? `redirects (${code})` : `answers ${code ?? "nothing"}`);
    } else if (ref.tag === "a" && isPage(url) && !url.pathname.endsWith("/")) {
      add(ref.page, ref.raw, 'page link without the trailing "/"');
    } else if (hash) {
      const html = pages.get(target);
      const id = decodeURIComponent(hash);
      if (html && !html.includes(`id="${id}"`) && !html.includes(`name="${id}"`)) {
        add(ref.page, ref.raw, `no element with id "${id}" on that page`);
      }
    }
  }

  const unique = [...new Map(problems.map((p) => [`${p.page} ${p.link} ${p.problem}`, p])).values()];
  const report = testInfo.outputPath("link-problems.json");
  writeFileSync(report, JSON.stringify(unique, null, 2));
  await testInfo.attach("link-problems.json", { path: report, contentType: "application/json" });
  if (notBuilt.size) testInfo.annotations.push({ type: "not built yet", description: [...notBuilt].join(", ") });
  console.log(`${pages.size} pages, ${status.size} files and pages checked, ${unique.length} problems`);
  expect(unique.map((p) => `${p.page}  →  ${p.link}  :  ${p.problem}`)).toEqual([]);
});
