// Link-preview images: each blog post's banner as a 1200 × 630 JPG in public/og/ (generated,
// not committed). Run before `next build` and `next dev`; a JPG already newer than its banner
// is kept. Names follow ogImagePath() in lib/og.ts.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import sharp from "sharp";

const POSTS = "content/blog";
const OUT = "public/og";
const ogName = (banner) => `${banner.replace(/^\/+uploads\//, "").replace(/\.[a-z0-9]+$/i, "").replace(/[^a-z0-9_-]+/gi, "-")}.jpg`;

mkdirSync(OUT, { recursive: true });
const banners = new Set();
for (const file of readdirSync(POSTS).filter((f) => f.endsWith(".md"))) {
  const banner = readFileSync(`${POSTS}/${file}`, "utf8").match(/^banner\s*=\s*"(\/uploads\/[^"]+)"/m)?.[1];
  if (banner) banners.add(banner);
}

let made = 0, missing = 0;
for (const banner of banners) {
  const src = `public${banner}`;
  if (!existsSync(src)) { missing++; continue; }
  const dest = `${OUT}/${ogName(banner)}`;
  if (existsSync(dest) && statSync(dest).mtimeMs >= statSync(src).mtimeMs) continue;
  // Close to 1.91:1 (the social banners at 1.7, the 16:9 ones): cropped from the middle, their text
  // and logo stay clear of the top and bottom. Square, tall or very wide old banners: whole, on black.
  const { width, height } = await sharp(src).metadata();
  const fit = width / height >= 1.6 && width / height <= 2.2 ? "cover" : "contain";
  await sharp(src).resize(1200, 630, { fit, position: "centre", background: "#000000" }).flatten({ background: "#000000" }).jpeg({ quality: 85, mozjpeg: true }).toFile(dest);
  made++;
}
console.log(`og images: ${banners.size} banners, ${made} made${missing ? `, ${missing} banner files missing` : ""}`);
