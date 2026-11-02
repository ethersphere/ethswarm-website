// Blog image rules, shared by the compressor (npm run images) and the check.
// Same settings as scripts/import-blog.py: WebP, quality 90, at most 2400px wide.
export const UPLOADS = "public/uploads";
export const POSTS = "content/blog";
export const MAX_WIDTH = 2400;
export const WEBP_QUALITY = 90;
export const RASTER = /\.(png|jpe?g)$/i;
/** PNG/JPG above this is compressed; smaller ones are already fine (e.g. small graphics). */
export const COMPRESS_OVER_BYTES = 300_000;
/** The check fails above this: a full-size upload that was never compressed. */
export const CHECK_OVER_BYTES = 500_000;
/** Files linked from outside the site (old newsletters, old ethswarm.org URLs): never converted or renamed.
    Named one by one, so a new upload (e.g. scc-recap-<month>-<year>.png) is still compressed. */
export const KEEP = /^(\d{4}\.(png|jpe?g)|SCC\d+\.png|scc(-0526-banner|-recap-copy|-recap|102025)\.png|scc(0426|0826banner)\.jpg|newsletter-.*\.png|Summit2024_icon\.png|summit-popup\.png|frame-[13]\.png|beeportOG\.png|fds-blog\.png|mec\.png|screenshot-2022-11-30-at-13-3[34]-\d+\.png)$/;
