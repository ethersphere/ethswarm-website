// Reads streamoverswarm's stream list (a Swarm feed) and keeps a copy for the Events page:
// content/streams.json (the streams) and public/images/events/streams/*.webp (their posters).
// Run by hand: `node scripts/fetch-streams.mjs`. Needs `cwebp` for the posters.
// If the gateway doesn't answer, nothing is changed and the last copy stays.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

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

const feed = await (await get(`${GATEWAY}/feeds/${OWNER}/${TOPIC}`)).json();
if (!Array.isArray(feed?.entries)) throw new Error("The stream feed has no entries list");

mkdirSync(IMAGES, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "streams-"));
const streams = [];
for (const e of feed.entries) {
  // Streams without a date (the setup demos) can't be placed on the page.
  if (!e.scheduledStartTime || !e.thumbnail || !e.topic) continue;
  const image = `${IMAGES}/${e.topic.slice(0, 8)}.webp`;
  if (!existsSync(image)) {
    const src = join(tmp, "poster");
    writeFileSync(src, Buffer.from(await (await get(`${GATEWAY}/bzz/${e.thumbnail}/`)).arrayBuffer()));
    try {
      execFileSync("cwebp", ["-quiet", "-q", "85", "-resize", "1280", "0", src, "-o", image], { stdio: "ignore" });
    } catch {
      // AVIF (and other formats cwebp can't read): to PNG first with macOS sips
      execFileSync("sips", ["-s", "format", "png", src, "--out", `${src}.png`], { stdio: "ignore" });
      execFileSync("cwebp", ["-quiet", "-q", "85", "-resize", "1280", "0", `${src}.png`, "-o", image]);
    }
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
rmSync(tmp, { recursive: true, force: true });

const before = existsSync(OUT) ? readFileSync(OUT, "utf8") : "";
const next = JSON.stringify({ source: `${GATEWAY}/feeds/${OWNER}/${TOPIC}`, fetchedAt: new Date().toISOString(), streams }, null, 2) + "\n";
writeFileSync(OUT, next);
console.log(`${streams.length} streams written to ${OUT}${before ? "" : " (new)"}`);
