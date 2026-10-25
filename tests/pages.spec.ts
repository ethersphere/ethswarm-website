import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

/*
 * Each main page opens, with and without its trailing "/", and arrives whole: a title,
 * the site's styles (the body has the bg/page colour from styles/tokens.css), no script
 * errors (a React hydration mismatch shows up here too), and no file of our own that
 * fails to load. Other sites' files (live figures, the CoW Swap widget, YouTube) are left
 * out: their failure is shown on the page as "unavailable" by design.
 */
const PAGES = [
  "",
  "vision/",
  "inside-swarm/",
  "developer-hub/",
  "run-a-node/",
  "access/",
  "tokenomics/",
  "grants/",
  "collaborations/",
  "release-catalog/",
  "blog/",
  "blog/events/",
  "blog/page/2/",
  "blog/2026/bee-2-8-3-release/",
  "events/",
  "events/streams/",
  "papers/",
  "book-of-swarm/",
  "book-of-swarm/persistence/",
  "search/",
  "foundation/",
  "jobs/",
  "privacy/",
  "discord-bot-terms/",
];
const WIDTHS = [1440, 768, 390];
const BG_PAGE = readFileSync("styles/tokens.css", "utf8").match(/--color-bg-page:\s*([^;]+);/)![1].trim();

/** Collects script errors and our own failed files while the page is open. */
function watch(page: Page, root: string) {
  const errors: string[] = [];
  const ours = (url: string) => url.startsWith(new URL(root).origin);
  page.on("pageerror", (e) => errors.push(`script error: ${e.message}`));
  // A file that fails is caught below with its address; these two only repeat that.
  const network = /^Failed to load resource|blocked by CORS policy/;
  page.on("console", (m) => {
    if (m.type() === "error" && ours(m.location().url || root) && !network.test(m.text())) errors.push(`console: ${m.text()}`);
  });
  page.on("requestfailed", (r) => {
    if (ours(r.url()) && r.failure()?.errorText !== "net::ERR_ABORTED") errors.push(`failed: ${r.url()} (${r.failure()?.errorText})`);
  });
  page.on("response", (r) => {
    if (ours(r.url()) && r.status() >= 400) errors.push(`${r.status()}: ${r.url()}`);
  });
  return errors;
}

async function expectWhole(page: Page) {
  await expect(page).toHaveTitle(/\S/);
  const [bg, expected] = await page.evaluate((token) => {
    const probe = document.createElement("div");
    probe.style.backgroundColor = token;
    document.body.append(probe);
    const want = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return [getComputedStyle(document.body).backgroundColor, want];
  }, BG_PAGE);
  expect(bg, "the site's styles are applied").toBe(expected);
}

for (const path of PAGES) {
  test.describe(`/${path}`, () => {
    for (const width of WIDTHS) {
      test(`opens whole at ${width}`, async ({ page, baseURL }) => {
        await page.setViewportSize({ width, height: 900 });
        const errors = watch(page, baseURL!);
        const response = await page.goto(path, { waitUntil: "load" });
        expect(response?.status()).toBe(200);
        await expectWhole(page);
        await page.waitForTimeout(500);
        expect(errors).toEqual([]);
      });
    }

    if (path) {
      test("opens without the trailing slash", async ({ page, baseURL }) => {
        const errors = watch(page, baseURL!);
        const response = await page.goto(path.replace(/\/$/, ""), { waitUntil: "load" });
        expect(response?.status()).toBe(200);
        await expectWhole(page);
        await page.waitForTimeout(500);
        expect(errors).toEqual([]);
      });
    }
  });
}

test("an unknown address shows the 404 page, styled", async ({ page }) => {
  const response = await page.goto("no/such/page/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expectWhole(page);
});
