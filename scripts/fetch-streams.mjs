// Reads streamoverswarm's stream list (a Swarm feed) and keeps a copy for the Events page:
// content/streams.json (the streams) and public/images/events/streams/*.webp (their posters).
// Run by hand (`npm run streams`, or the update-streams skill); it prints what changed.
// If the gateway doesn't answer, nothing is changed and the last copy stays.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const GATEWAY = "https://api.gateway.ethswarm.org";
// streamoverswarm.eth.limo/config.js: VITE_STREAM_STATE_OWNER and VITE_STREAM_STATE_TOPIC "swarm-stream"
const OWNER = "352eabdea9cb05e984a8828d2a6df3d3b5023260";
const TOPIC = "cfbbc155d709547b198638d0fb11d733359561538d8bd606a9ab257354d13bcc"; // keccak256("swarm-stream")
const WATCH = "https://streamoverswarm.eth.limo/#/watch"; // the stream site uses a hash router
const OUT = "content/streams.json";
const IMAGES = "public/images/events/streams";

const get = async (url) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res;
};

let feed;
try {
  feed = await (await get(`${GATEWAY}/feeds/${OWNER}/${TOPIC}`)).json();
  if (!Array.isArray(feed?.entries)) throw new Error("the stream feed has no entries list");
} catch (err) {
  console.error(`Stream list not updated, the last copy stays: ${err.message}`);
  process.exit(1);
}

mkdirSync(IMAGES, { recursive: true });
const streams = [];
const skipped = [];
for (const e of feed.entries) {
  // Streams without a date or poster (the setup demos) can't be placed on the page.
  if (!e.scheduledStartTime || !e.thumbnail || !e.topic) {
    skipped.push(e.title?.trim() || e.topic);
    continue;
  }
  const image = `${IMAGES}/${e.topic.slice(0, 8)}.webp`;
  if (!existsSync(image)) {
    const poster = Buffer.from(await (await get(`${GATEWAY}/bzz/${e.thumbnail}/`)).arrayBuffer());
    await sharp(poster).resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 85 }).toFile(image);
  }
  streams.push({
    title: e.title.trim(),
    description: e.description ?? "",
    state: e.state,
    start: e.scheduledStartTime,
    durationSeconds: e.duration ? Math.round(e.duration) : undefined,
    watch: `${WATCH}/${e.mediaType ?? "video"}/${e.owner}/${e.topic}`,
    image: image.replace(/^public/, ""),
  });
}

// Posters of streams no longer in the list go too.
const used = new Set(streams.map((s) => `public${s.image}`));
const dropped = readdirSync(IMAGES).filter((f) => !used.has(`${IMAGES}/${f}`));
for (const f of dropped) rmSync(`${IMAGES}/${f}`);

// What changed since the last copy, for the person running it.
const before = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")).streams : [];
const key = (s) => s.watch;
const old = new Map(before.map((s) => [key(s), s]));
const now = new Map(streams.map((s) => [key(s), s]));
const day = (s) => s.start.slice(0, 10);
const added = streams.filter((s) => !old.has(key(s)));
const removed = before.filter((s) => !now.has(key(s)));
const changed = streams.filter((s) => old.has(key(s)) && JSON.stringify({ ...old.get(key(s)) }) !== JSON.stringify({ ...s }));

writeFileSync(OUT, JSON.stringify({ source: `${GATEWAY}/feeds/${OWNER}/${TOPIC}`, streams }, null, 2) + "\n");

console.log(`${streams.length} streams in ${OUT}`);
for (const [label, list] of [["New", added], ["Changed", changed], ["Gone", removed]]) {
  if (list.length) console.log(`${label}:\n${list.map((s) => `  ${day(s)}  ${s.state.padEnd(9)} ${s.title}`).join("\n")}`);
}
if (!added.length && !changed.length && !removed.length) console.log("No changes.");
if (skipped.length) console.log(`Left out (no date or poster): ${skipped.join(", ")}`);
