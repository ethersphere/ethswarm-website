/*
 * Link previews (X, LinkedIn, Slack, Telegram, …). Their crawlers fetch the image from their own
 * servers, so it needs the full address: the live site's. Each post shares its own banner,
 * as a 1200 × 630 JPG made at build time (scripts/og-images.mjs): the size every platform
 * expects, in a format they all read (LinkedIn doesn't reliably show WebP).
 */
export const SITE_URL = "https://www.ethswarm.org";

/** "/uploads/sotn-september-2026.webp" → "/og/sotn-september-2026.jpg". Same rule as scripts/og-images.mjs. */
export const ogImagePath = (banner: string) => `/og/${banner.replace(/^\/+uploads\//, "").replace(/\.[a-z0-9]+$/i, "").replace(/[^a-z0-9_-]+/gi, "-")}.jpg`;

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
