// Reads streamoverswarm's stream list (a Swarm feed) and keeps a copy for the Events page:
// content/streams.json (the streams) and public/images/events/streams/*.webp (their posters).
// Run by hand (`npm run streams`, or the update-streams skill); it prints what changed.
// If the gateway doesn't answer, nothing is changed and the last copy stays.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const GATEWAY = "https://api.gateway.ethswarm.org";
// streamoverswarm.eth.limo/config.json: catalog.owner and catalog.topic "swarm-stream-devcon"
// (since Devcon 8, November 2026; before that owner 352eabde…, topic "swarm-stream").
const OWNER = "fad39428dfd0af6c45d8c1eb01145d7483446b3d";
const TOPIC = "a6b0ef7e38dfed78ab5b09dd612c4bede645305305c43bd83c338c7f1c56520d"; // keccak256("swarm-stream-devcon")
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
  // The feed is the list itself; the one before Devcon 8 kept it under "entries".
  if (!Array.isArray(feed)) feed = feed?.entries;
  if (!Array.isArray(feed)) throw new Error("the stream feed is not a list of streams");
} catch (err) {
  console.error(`Stream list not updated, the last copy stays: ${err.message}`);
  process.exit(1);
}

mkdirSync(IMAGES, { recursive: true });
// The last copy: what changed is printed below, and it remembers when the streams from
// before Devcon 8 started. They were moved to the new feed without their start time (its
// "timestamp" is when the stream was created, days before some of them), and their links
// changed, so they are told apart by title.
const before = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")).streams : [];
const knownStart = new Map(before.map((s) => [s.title, s.start]));
const streams = [];
const skipped = [];
for (const e of feed) {
  const start = e.scheduledStartTime ?? knownStart.get(e.title?.trim());
  // Streams without a date or poster (the setup demos) can't be placed on the page.
  if (!start || !e.thumbnail || !e.topic) {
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
    start,
    durationSeconds: e.duration ? Math.round(e.duration) : undefined,
    watch: `${WATCH}/${e.mediatype ?? e.mediaType ?? "video"}/${e.owner}/${e.topic}`,
    image: image.replace(/^public/, ""),
  });
}

// Posters of streams no longer in the list go too.
const used = new Set(streams.map((s) => `public${s.image}`));
const dropped = readdirSync(IMAGES).filter((f) => !used.has(`${IMAGES}/${f}`));
for (const f of dropped) rmSync(`${IMAGES}/${f}`);

// What changed since the last copy, for the person running it.
const key = (s) => s.title;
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
