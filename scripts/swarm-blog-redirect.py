#!/usr/bin/env python3
"""
Build the redirect page published to the old blog's Swarm feed (`swarm-blog`,
blog.swarm.eth / blog.swarm.bzz.link), so links to the old Hugo blog on Swarm
land on the same post in the new site on Swarm (swarm.bzz.link/blog/...).

Swarm serves static files and can't send HTTP redirects, so this is one HTML
page, uploaded as both the index and the error document: every old path loads
it and a script sends the visitor on. The map comes from
docs/blog-redirects.vercel.json, the same table blog.ethswarm.org uses.

    python3 scripts/swarm-blog-redirect.py [out-dir]   # default: out-swarm-blog
"""
import html
import json
import sys
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent.parent
TARGET = "https://swarm.bzz.link"
OUT = Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / "out-swarm-blog")

rules = json.loads((ROOT / "docs/blog-redirects.vercel.json").read_text())["redirects"]
paths = {}
for r in rules:
    src = r["source"]
    if src in ("/(.*)", "/:path*"):
        continue
    src = unquote(src.removesuffix("{/}?")).rstrip("/") or "/"
    paths[src] = urlparse(r["destination"]).path

page = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Swarm blog has moved</title>
<meta name="robots" content="noindex">
<noscript><meta http-equiv="refresh" content="0; url={TARGET}/blog/"></noscript>
<script>
(function () {{
  var map = {json.dumps(paths, ensure_ascii=False, separators=(",", ":"))};
  var path = decodeURIComponent(location.pathname).replace(/\\/+$/, "") || "/";
  // "#1-meanwhile-in-swarm" arrives as a fragment, not part of the path.
  var dest = map[path] || map[path + "/" + decodeURIComponent(location.hash)] || "/blog/";
  location.replace("{TARGET}" + dest);
}})();
</script>
</head>
<body>
<p>The Swarm blog has moved to <a href="{html.escape(TARGET)}/blog/">{html.escape(TARGET.removeprefix("https://"))}/blog/</a>.</p>
</body>
</html>
"""

OUT.mkdir(parents=True, exist_ok=True)
for name in ("index.html", "404.html"):
    (OUT / name).write_text(page, encoding="utf-8")
print(f"{len(paths)} paths -> {OUT}")
