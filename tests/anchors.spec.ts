import { expect, test } from "@playwright/test";
import { crawl, pool } from "./crawl";

/*
 * Every link to a spot on a page ("/vision/#manifesto") lands with that spot on screen:
 * opened in the browser, the target sits below the sticky header and inside the window.
 * links.spec.ts checks the spot exists; this checks a visitor can see it (22 Oct: the
 * home page's Manifesto link landed with the heading under the header).
 * A spot not shown at this width (the Release Catalog's phone-only year list) is skipped.
 */
test("links to a spot on a page land with it in view", async ({ request, context, baseURL }) => {
  test.setTimeout(10 * 60_000);
  const root = baseURL!;
  const { refs } = await crawl(request, root);
  const targets = [...new Set(refs.filter((r) => r.tag === "a" && r.url.startsWith(root) && r.url.includes("#")).map((r) => r.url))];
  expect(targets.length).toBeGreaterThan(0);

  // One visit per page; each spot on it is then reached the way a link does it, by its hash.
  const byPage = new Map<string, string[]>();
  for (const url of targets) {
    const [path, hash] = url.split("#");
    byPage.set(path, [...(byPage.get(path) ?? []), hash]);
  }

  // Several pages are checked at once, each in its own tab: most of the time is the wait after
  // each jump, and one tab at a time made this the slowest test (about 3.5 min per project).
  const TABS = 6;
  const problems: string[] = [];
  let checked = 0;
  await pool([...byPage].sort(), TABS, async ([path, hashes]) => {
    const page = await context.newPage();
    await page.goto(path, { waitUntil: "load" });
    for (const hash of hashes.sort()) {
      const where = await page.evaluate(async (hash) => {
        window.scrollTo(0, 0);
        location.hash = hash;
        await new Promise((r) => setTimeout(r, 150)); // the jump, and a page reacting to it (Possibility opens the story)
        const target = document.getElementById(decodeURIComponent(hash));
        if (!target) return "missing";
        if (target.getClientRects().length === 0) return "hidden";
        return {
          top: target.getBoundingClientRect().top,
          header: document.querySelector("header")?.getBoundingClientRect().bottom ?? 0,
          height: innerHeight,
        };
      }, hash);
      const at = `${path.slice(root.length - 1)}#${hash}`;
      if (where === "hidden") continue;
      checked++;
      if (where === "missing") problems.push(`${at}  :  no element with that id`);
      else if (where.top < where.header - 1) problems.push(`${at}  :  lands under the header (top ${Math.round(where.top)}px, header ends ${Math.round(where.header)}px)`);
      else if (where.top > where.height - 40) problems.push(`${at}  :  lands below the window (top ${Math.round(where.top)}px)`);
    }
    await page.close();
  });
  problems.sort();
  console.log(`${checked} links to a spot on a page checked (${targets.length - checked} not shown at this width), ${problems.length} problems`);
  expect(problems).toEqual([]);
});
