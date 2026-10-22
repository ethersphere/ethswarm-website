import { writeFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { crawl, pool } from "./crawl";

/*
 * Links to other sites, each address checked once. Run on its own (npm run test:external):
 * other sites go down, rate-limit and block robots, so this one is read, not trusted.
 * Fails on an address on the site's own pages that is gone (404, 410) or doesn't answer
 * at all (an X post or broadcast too: asked as a browser, x.com's 404 means gone). A site
 * that refuses robots (401, 403, 429, LinkedIn's 999, X otherwise) or has a server
 * error is only listed, and so are dead links inside old blog posts: they were written
 * years ago and were already dead on blog.ethswarm.org (see external-links.json).
 */
const REFUSES_ROBOTS = new Set([401, 403, 405, 429, 999]);
const ROBOT_WALLS = /^https?:\/\/(www\.)?(twitter\.com|linkedin\.com)\//;
// x.com answers a browser: 200 for a broadcast or profile that exists, 404 for one that is
// gone (22 Oct: 12 community-call broadcasts). Asked as a browser, its 404 is trusted.
const X = /^https?:\/\/(www\.)?x\.com\//;
const BROWSER = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const POST = /^\/blog\/\d{4}\//;

test("links to other sites still lead somewhere @external", async ({ request, baseURL }, testInfo) => {
  test.skip(testInfo.project.name === "bzz", "other sites are the same from every path: checked once, at the root");
  test.setTimeout(30 * 60_000);
  const root = baseURL!;
  const origin = new URL(root).origin;
  const { refs } = await crawl(request, root);
  const onPages = new Map<string, Set<string>>();
  for (const ref of refs) {
    if (!/^https?:/.test(ref.url) || ref.url.startsWith(origin)) continue;
    const url = ref.url.split("#")[0];
    if (!onPages.has(url)) onPages.set(url, new Set());
    onPages.get(url)!.add(ref.page.slice(root.length - 1) || "/");
  }

  const gone: string[] = [];
  const goneInPosts: string[] = [];
  const unsure: string[] = [];
  await pool([...onPages.keys()], 8, async (url) => {
    const ask = (method: "HEAD" | "GET") =>
      request.fetch(url, { method, failOnStatusCode: false, timeout: 20_000, headers: { "user-agent": X.test(url) ? BROWSER : "Mozilla/5.0 (ethswarm.org link check)" } });
    let code: number | string;
    try {
      code = (await ask("HEAD")).status();
      if (code >= 400) code = (await ask("GET")).status();
    } catch (e) {
      try {
        code = (await ask("GET")).status();
      } catch {
        code = String(e).split("\n")[0].slice(0, 80);
      }
    }
    if (typeof code === "number" && code < 400) return;
    const pages = [...onPages.get(url)!].sort((a, b) => Number(POST.test(a)) - Number(POST.test(b)));
    const line = `${url}  :  ${code}  (on ${pages.length} page${pages.length > 1 ? "s" : ""}, e.g. ${pages[0]})`;
    if (ROBOT_WALLS.test(url) || (X.test(url) && code !== 404) || (typeof code === "number" && (REFUSES_ROBOTS.has(code) || code >= 500))) unsure.push(line);
    else if (pages.every((page) => POST.test(page))) goneInPosts.push(line);
    else gone.push(line);
  });

  const report = testInfo.outputPath("external-links.json");
  writeFileSync(report, JSON.stringify({ gone: gone.sort(), goneInPosts: goneInPosts.sort(), unsure: unsure.sort() }, null, 2));
  await testInfo.attach("external-links.json", { path: report, contentType: "application/json" });
  if (goneInPosts.length) testInfo.annotations.push({ type: "dead in old blog posts", description: `${goneInPosts.length}, see external-links.json` });
  if (unsure.length) testInfo.annotations.push({ type: "could not check", description: `${unsure.length}, see external-links.json` });
  console.log(
    `${onPages.size} addresses on other sites: ${gone.length} gone from the site's pages, ` +
      `${goneInPosts.length} gone inside blog posts, ${unsure.length} could not be checked (${report})`,
  );
  expect(gone.sort()).toEqual([]);
});
