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
