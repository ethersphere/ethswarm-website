// Export a blog banner from the Swarm social assets file in Figma, by frame name.
//
//   node scripts/figma-banner.mjs "Community call recap — October" scc-recap-october-2026
//   node scripts/figma-banner.mjs --list            # every frame name on the Monthly series page
//
// Writes public/uploads/<name>.png at the frame's own size (1462 × 860); the image step
// (npm run images, or the pre-commit hook) then turns it into WebP and updates the links.
// Needs FIGMA_TOKEN in the environment (a Figma personal access token with file read).
// The file is Gasper's team copy "Swarm social assets — colour"; pass another key with
// FIGMA_FILE if the banners move.
import { writeFileSync } from "node:fs";

const FILE = process.env.FIGMA_FILE ?? "uT5Yp2xX6PzptrdeLgGkXr";
const token = process.env.FIGMA_TOKEN;
if (!token) {
  console.error("FIGMA_TOKEN is not set.");
  process.exit(1);
}
const api = async (path) => {
  const res = await fetch(`https://api.figma.com/v1/${path}`, { headers: { "X-Figma-Token": token } });
  if (!res.ok) throw new Error(`Figma ${res.status}: ${await res.text()}`);
  return res.json();
};

const file = await api(`files/${FILE}?depth=4`);
const frames = [];
const walk = (node) => {
  if (node.type === "FRAME") frames.push({ id: node.id, name: node.name });
  for (const child of node.children ?? []) walk(child);
};
walk(file.document);

const [wanted, name] = process.argv.slice(2);
if (!wanted || wanted === "--list") {
  for (const frame of frames) console.log(frame.name);
  process.exit(0);
}
const frame = frames.find((f) => f.name.toLowerCase() === wanted.toLowerCase());
if (!frame) {
  console.error(`No frame "${wanted}". Run with --list to see the names.`);
  process.exit(1);
}
if (!name || !/^[a-z0-9-]+$/.test(name)) {
  console.error("Give the file name as the second argument: lower case, digits and -, no extension.");
  process.exit(1);
}
const { images } = await api(`images/${FILE}?ids=${encodeURIComponent(frame.id)}&format=png&scale=1`);
const png = Buffer.from(await (await fetch(images[frame.id])).arrayBuffer());
const out = `public/uploads/${name}.png`;
writeFileSync(out, png);
console.log(`${frame.name} -> ${out} (${Math.round(png.length / 1000)} KB)`);
