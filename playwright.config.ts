import { defineConfig, devices } from "@playwright/test";

/*
 * Browser tests. By default they run against out/ (run `npm run build` first), served
 * twice: at a root like Vercel ("root") and under a node path like /bzz/<hash>/ ("bzz").
 * BASE_URL points them at a deployed copy instead, e.g. staging:
 *   BASE_URL=https://ethswarm-website-staging.vercel.app/ npm run test:e2e
 * Links to other sites are checked only by `npm run test:external` (they flake).
 */
const BZZ = "/bzz/a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2";
const remote = process.env.BASE_URL?.replace(/\/?$/, "/");

export default defineConfig({
  testDir: "tests",
  outputDir: "test-results",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  timeout: 60_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 }, trace: "retain-on-failure" },
  projects: remote
    ? [{ name: "remote", use: { baseURL: remote } }]
    : [
        { name: "root", use: { baseURL: "http://localhost:4310/" } },
        { name: "bzz", use: { baseURL: `http://localhost:4311${BZZ}/` } },
      ],
  webServer: remote
    ? undefined
    : [
        { command: "node scripts/serve-out.mjs 4310", url: "http://localhost:4310/", reuseExistingServer: true },
        { command: `node scripts/serve-out.mjs 4311 ${BZZ}`, url: `http://localhost:4311${BZZ}/`, reuseExistingServer: true },
      ],
});
