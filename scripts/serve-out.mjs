// Serves out/ for the browser tests, the two ways the site is served in real life:
//   node scripts/serve-out.mjs 4310                  like Vercel: at the root, "x" → 308 "x/"
//   node scripts/serve-out.mjs 4311 /bzz/<hash>      like a Bee node: only under the path,
//                                                    no redirect, "x" → x.html
// A miss gets 404.html with status 404; anything outside the path is a bare 404.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join } from "node:path";

const ROOT = "out";
const PORT = Number(process.argv[2]);
const PREFIX = process.argv[3] ?? "";
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
  ".xml": "application/xml",
};

const isFile = async (path) => {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
};

createServer(async (req, res) => {
  const send = async (status, path) => {
    res.writeHead(status, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" });
    res.end(req.method === "HEAD" ? undefined : await readFile(path));
  };
  let url;
  try {
    url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  } catch {
    res.writeHead(400);
    return res.end();
  }
  if (!url.startsWith(PREFIX + "/")) {
    res.writeHead(404);
    return res.end();
  }
  const path = url.slice(PREFIX.length);
  const file = join(ROOT, path);
  if (path.endsWith("/")) {
    if (await isFile(join(file, "index.html"))) return send(200, join(file, "index.html"));
  } else if (!PREFIX && (await isFile(join(file, "index.html")))) {
    res.writeHead(308, { location: req.url.replace(/(\?|$)/, "/$1") });
    return res.end();
  } else {
    for (const candidate of [file, `${file}.html`]) if (await isFile(candidate)) return send(200, candidate);
  }
  return send(404, join(ROOT, "404.html"));
}).listen(PORT, () => console.log(`out/ on http://localhost:${PORT}${PREFIX}/`));
