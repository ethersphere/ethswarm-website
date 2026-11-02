// Compress blog images: PNG/JPG in public/uploads larger than 300 KB or wider than
// 2400px become WebP (quality 90, max 2400px wide), the original is removed, and
// links in content/blog/*.md are updated. WebP wider than 2400px is scaled down in place. Run by hand (npm run images) or by the
// pre-commit hook. --changed-files prints the Markdown files it rewrote (for the hook).
import { readdirSync, readFileSync, statSync, unlinkSync, writeFileSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";
import sharp from "sharp";
import { COMPRESS_OVER_BYTES, KEEP, MAX_WIDTH, POSTS, RASTER, UPLOADS, WEBP_QUALITY } from "./image-rules.mjs";

const listChanged = process.argv.includes("--changed-files");
const log = (...a) => console.error(...a);

function* walk(dir) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield path;
  }
}

const renamed = new Map(); // "/uploads/a.png" -> "/uploads/a.webp"
let before = 0;
let after = 0;

for (const path of walk(UPLOADS)) {
  if (/\.webp$/i.test(path)) {
    const { width = 0 } = await sharp(path).metadata();
    if (width <= MAX_WIDTH) continue;
    const size = statSync(path).size;
    const smaller = await sharp(path).resize({ width: MAX_WIDTH }).webp({ quality: WEBP_QUALITY, effort: 6 }).toBuffer();
    writeFileSync(path, smaller);
    before += size;
    after += smaller.length;
    log(`  ${relative(UPLOADS, path)} scaled from ${width}px to ${MAX_WIDTH}px`);
    continue;
  }
  if (!RASTER.test(path)) continue;
  if (KEEP.test(relative(UPLOADS, path))) continue;
  const size = statSync(path).size;
  const { width = 0 } = await sharp(path).metadata();
  if (size <= COMPRESS_OVER_BYTES && width <= MAX_WIDTH) continue;

  const webp = await sharp(path)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY, effort: 6 })
    .toBuffer();
  if (webp.length >= size && width <= MAX_WIDTH) continue; // WebP would not help: keep it

  let target = path.slice(0, -extname(path).length) + ".webp";
  if (existsSync(target)) target = path + ".webp";
  writeFileSync(target, webp);
  unlinkSync(path);
  renamed.set("/uploads/" + relative(UPLOADS, path), "/uploads/" + relative(UPLOADS, target));
  before += size;
  after += webp.length;
  log(`  ${relative(UPLOADS, path)} (${Math.round(size / 1000)} KB) -> ${relative(UPLOADS, target)} (${Math.round(webp.length / 1000)} KB)`);
}

const changed = [];
if (renamed.size && existsSync(POSTS)) {
  for (const file of readdirSync(POSTS).filter((f) => f.endsWith(".md"))) {
    const path = join(POSTS, file);
    const text = readFileSync(path, "utf8");
    let next = text;
    for (const [from, to] of renamed) next = next.split(from).join(to);
    if (next !== text) {
      writeFileSync(path, next);
      changed.push(path);
    }
  }
}

if (before) {
  log(`Images: ${renamed.size} converted (${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB), ${changed.length} post(s) updated.`);
} else {
  log("Images: nothing to compress.");
}
if (listChanged) for (const path of changed) console.log(path);
