import { expect, test } from "@playwright/test";

/*
 * The things a visitor clicks do what they should, and land on the right address both at
 * a root and under /bzz/<hash>/ (every check compares against baseURL, never "/").
 */

test("desktop menu opens and goes to a page", async ({ page, baseURL }) => {
  await page.goto("");
  const nav = page.getByRole("navigation", { name: "Main" });
  await nav.locator("summary").first().click();
  const link = nav.locator("details[open] a").first();
  await expect(link).toBeVisible();
  const href = await link.evaluate((a: HTMLAnchorElement) => a.href);
  expect(href.startsWith(baseURL!) || !href.startsWith(new URL(baseURL!).origin)).toBe(true);
  await link.click();
  await expect(page).toHaveURL(href);
});

test("mobile menu opens, a group expands, a link goes to its page", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("");
  const menu = page.locator("details[data-mobile-menu]");
  await menu.locator("> summary").click();
  await expect(menu).toHaveAttribute("open", "");
  await menu.locator('details[name="mobile-nav"] > summary').first().click();
  const link = menu.locator('details[name="mobile-nav"][open] a').first();
  await expect(link).toBeVisible();
  const href = await link.evaluate((a: HTMLAnchorElement) => a.href);
  await link.click();
  await expect(page).toHaveURL(href);
});

test("logo goes home", async ({ page, baseURL }) => {
  await page.goto("vision/");
  await page.getByRole("link", { name: "Swarm home" }).click();
  await expect(page).toHaveURL(baseURL!);
});

test("blog: category tab, page 2, a post", async ({ page, baseURL }) => {
  await page.goto("blog/");
  await page.getByRole("navigation", { name: "Blog categories" }).getByRole("link", { name: /events/i }).click();
  await expect(page).toHaveURL(`${baseURL}blog/events/`);
  await page.goto("blog/");
  await page.getByRole("navigation", { name: "Pages" }).getByRole("link", { name: "2", exact: true }).click();
  await expect(page).toHaveURL(`${baseURL}blog/page/2/`);
  const post = page.locator(`main a[href*="blog/20"]`).first();
  const href = await post.evaluate((a: HTMLAnchorElement) => a.href);
  await post.click();
  await expect(page).toHaveURL(href);
  await expect(page.locator("main h1")).toBeVisible();
});

test("story card: Continue reading opens and closes", async ({ page }) => {
  await page.goto("inside-swarm/");
  const button = page.getByRole("button", { name: "Continue reading" }).first();
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await expect(page.getByRole("button", { name: "Show less" }).first()).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: "Show less" }).first().click();
  await expect(page.getByRole("button", { name: "Continue reading" }).first()).toHaveAttribute("aria-expanded", "false");
});

test("Developer Hub: category tabs and filter chips", async ({ page }) => {
  await page.goto("developer-hub/");
  const tabs = page.getByRole("tablist", { name: "Catalog categories" }).getByRole("tab");
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  const chips = page.locator("#build-with button[aria-pressed]");
  const all = chips.first();
  await expect(all).toHaveAttribute("aria-pressed", "true");
  await chips.nth(1).click();
  await expect(chips.nth(1)).toHaveAttribute("aria-pressed", "true");
  await expect(all).toHaveAttribute("aria-pressed", "false");
  await all.click();
  await expect(chips.nth(1)).toHaveAttribute("aria-pressed", "false");
});

test("animation: play, pause, resume", async ({ page }) => {
  await page.goto("inside-swarm/");
  const frame = page.frameLocator('iframe[src*="animations/"]').first();
  await page.locator('iframe[src*="animations/"]').first().scrollIntoViewIfNeeded();
  const cue = frame.locator("button.sp-cue");
  await expect(cue).toHaveAttribute("aria-label", "Play the animation");
  await cue.click();
  await expect(cue).toHaveAttribute("aria-label", "Pause the animation");
  await cue.click();
  await expect(cue).toHaveAttribute("aria-label", "Resume the animation");
});

test("404 page leads back home", async ({ page, baseURL }) => {
  await page.goto("some/deep/unknown/path/");
  await page.getByRole("link", { name: "Back to the home page" }).click();
  await expect(page).toHaveURL(baseURL!);
});
