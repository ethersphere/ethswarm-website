// Fails if a blog image was never compressed: a PNG/JPG over 500 KB, or any image
// wider than 2400px. Fix with: npm run images.
import { readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import sharp from "sharp";
import { CHECK_OVER_BYTES, MAX_WIDTH, RASTER, UPLOADS } from "./image-rules.mjs";

function* walk(dir) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield path;
  }
}

const problems = [];
for (const path of walk(UPLOADS)) {
  if (!/\.(png|jpe?g|webp|gif)$/i.test(path)) continue;
  const size = statSync(path).size;
  const { width = 0 } = await sharp(path, { animated: false }).metadata();
  const name = relative(UPLOADS, path);
  if (RASTER.test(path) && size > CHECK_OVER_BYTES) problems.push(`${name}: ${Math.round(size / 1000)} KB, not compressed`);
  else if (width > MAX_WIDTH) problems.push(`${name}: ${width}px wide (max ${MAX_WIDTH})`);
}

if (problems.length) {
  console.error(`Blog images need compressing (run: npm run images):\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log("Images: all compressed.");
