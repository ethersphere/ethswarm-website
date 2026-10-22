#!/usr/bin/env python3
"""
Import the Foundation blog from ethersphere/ethswarm-blog-hugo into this site.

Re-runnable until the switch: posts keep being written in the Hugo repo until then.

    python3 scripts/import-blog.py [path-to-ethswarm-blog-hugo]

- Copies content/foundation/posts/*.md, then content/hive/posts/*.md (the old "Swarm Hive"
  section; Gasper, 22 Oct), to content/blog/, text unchanged except:
  leading blank lines removed, Hugo-only `url` / `aliases` lines dropped, and a
  `slug` added where the live URL does not end in the file name, and links to another
  post's old blog address pointed at its new one, and an editor's note above a few old posts
  (EDITOR_NOTES) (URL endings longer than
  70 characters are shortened, for Swarm's path limit). New URL rule:
  /blog/<year>/<slug or file name>/.
- Copies content/_index.md (featured posts) unchanged to content/blog/_index.md.
- Copies the /uploads/ images those posts reference into public/uploads/, as WebP
  (quality 90, at most 2400px wide; decided 24 Sep). GIF, SVG and WebP are copied as
  they are, and so is any image whose WebP would be larger. Posts' image links are
  rewritten to the new names.
- Writes docs/blog-redirects.csv: live blog.ethswarm.org URL (and Hugo aliases) ->
  new URL, for the forwarding pages. The live URL is reproduced with Hugo's own rules (url field,
  then slug, then the title made into a path). Each old URL is listed once; a `#` in it is
  written %23, as the old blog's own links send it. The blog home and category pages are
  added at the end.
- Writes docs/blog-redirects.vercel.json: the same list as a `redirects` block for the
  old blog's Vercel project (blog.ethswarm.org), pointing at www.ethswarm.org, then a
  catch-all to /blog/. Never edit it by hand: re-run this script.
- A Hive post that is also a Foundation post (same file name) is not copied twice: its
  /hive/ address points at the Foundation post. The Chinese section (/zh/) is not carried
  over (Gasper, 22 Oct): its addresses fall through to the blog home.
"""
import csv
import json
import os
from concurrent.futures import ProcessPoolExecutor
import re
import shutil
import subprocess
import sys
import tomllib
import unicodedata
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1] if len(sys.argv) > 1 else ROOT.parent / "ethswarm-blog-hugo")
POSTS = SRC / "content/foundation/posts"
HIVE = SRC / "content/hive/posts"
UPLOADS = SRC / "static/uploads"
OUT_POSTS = ROOT / "content/blog"
OUT_UPLOADS = ROOT / "public/uploads"
REDIRECTS = ROOT / "docs/blog-redirects.csv"
VERCEL_REDIRECTS = ROOT / "docs/blog-redirects.vercel.json"
# www is the canonical host: the bare domain redirects to it, so pointing there saves a hop (#32).
NEW_BASE = "https://www.ethswarm.org"
MAX_WIDTH = 2400
WEBP_QUALITY = 90
OLD_BASE = "https://blog.ethswarm.org"
# Marked draft in the Hugo repo, yet blog.ethswarm.org serves them (checked 22 Oct, #32):
# they are public, so they are published here too.
LIVE_DRAFTS = {"bee-v0.6.0-release-update-public-demo", "swarm-community-call-23-february-recap"}
# Two posts share an old URL and the old blog shows the one named here (its text checked
# against the live page, 22 Oct); otherwise the first file in url_first order keeps it.
LIVE_OWNER = {"/foundation/2021/#1-meanwhile-in-swarm/": "swarm-state-of-the-network"}
# A note put above a post's text, for old posts readers could take as current (Gasper, 22 Oct).
EDITOR_NOTES = {
    "bzz-tokenomics": "> *Written in October 2021. For how BZZ works today, see [Tokenomics](/tokenomics/).*",
}
# Links inside a post that were already broken on blog.ethswarm.org, found by the browser
# tests (22 Oct): post → {as written: what it should be}. A heading with another id; an
# image asked for as .jpeg that the Hugo repo has as .png.
LINK_FIXES = {
    "bee-v2.3.0-pre-release-notice": {"#Step-Four-Re-stake-xBZZ": "#step-14-re-stake-xbzz"},
    "the-origins-of-swarm": {"/uploads/og6.jpeg": "/uploads/og6.png"},
}
# A link to another site written without "https://" ("](app.ethswarm.org)"): a browser
# reads it as a page of this site. Only domain endings, so "](image.png)" is left alone.
BARE_DOMAIN = re.compile(r"\]\(((?:[a-z0-9-]+\.)+(?:org|link|com|io|net|limo|eth|dev)(?:/[^)\s]*)?)\)")
# Longest URL ending that keeps every built file path within Swarm's 100-character limit
# (_next/data/b/blog/<year>/<slug>.json), with a 2-character margin. Longer ones are
# cut at a word boundary.
MAX_SLUG = 70

FRONT = re.compile(r"\A\+\+\+\n(.*?)\n\+\+\+\n", re.S)
UPLOAD_REF = re.compile(r"/uploads/[^\s\"')\]]+")
OLD_LINK = re.compile(r"(\]\()((?:https://blog\.ethswarm\.org)?/(?:foundation|hive)/\d{4}/[^)\s#]+)")


def convert(rel: str) -> tuple[str, str]:
    """Write one image to public/uploads; returns (old name, new name)."""
    from PIL import Image

    src = UPLOADS / rel
    if src.suffix.lower() not in (".png", ".jpg", ".jpeg"):
        dest = OUT_UPLOADS / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dest)
        return rel, rel
    new_rel = str(Path(rel).with_suffix(".webp"))
    if (UPLOADS / new_rel).exists():  # an image of that name already exists as WebP
        new_rel = str(Path(rel).with_suffix(Path(rel).suffix + ".webp"))
    image = Image.open(src)
    image.load()
    if image.width > MAX_WIDTH:
        image = image.resize((MAX_WIDTH, round(image.height * MAX_WIDTH / image.width)), Image.LANCZOS)
    if image.mode not in ("RGB", "RGBA"):
        image = image.convert("RGBA")
    dest = OUT_UPLOADS / new_rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    image.save(dest, "WEBP", quality=WEBP_QUALITY, method=6)
    if dest.stat().st_size >= src.stat().st_size:  # WebP not smaller: keep the original
        dest.unlink()
        shutil.copy2(src, OUT_UPLOADS / rel)
        return rel, rel
    return rel, new_rel


def hugo_path(title: str) -> str:
    """Hugo's title -> path segment: spaces to dashes, drop punctuation, collapse dashes, lower-case."""
    out = []
    for ch in title.strip():
        if ch.isspace():
            out.append("-")
        elif ch.isalnum() or ch in "._-~#" or unicodedata.category(ch).startswith("M"):
            out.append(ch)
    return re.sub(r"-{2,}", "-", "".join(out)).lower()


def main() -> None:
    if not POSTS.is_dir():
        sys.exit(f"Not found: {POSTS}")
    OUT_POSTS.mkdir(parents=True, exist_ok=True)
    OUT_UPLOADS.mkdir(parents=True, exist_ok=True)
    REDIRECTS.parent.mkdir(parents=True, exist_ok=True)
    for old in OUT_POSTS.glob("*.md"):
        old.unlink()

    # The blog home's settings (featured posts), unchanged: same keys, same values.
    shutil.copy2(SRC / "content/_index.md", OUT_POSTS / "_index.md")

    used_urls: dict[str, str] = {}
    old_urls: dict[str, tuple[str, str, str]] = {}
    categories: set[str] = set()
    missing_images, images = set(), set()

    # A file whose name matches its URL goes first, so it keeps that URL if two posts
    # shared one on the old blog; the other then falls back to its own file name.
    def url_first(src: Path) -> tuple[bool, str]:
        return (src.stem.endswith(tuple(f"-{n}" for n in range(1, 10))), src.name)

    new_paths: dict[str, str] = {}  # file name -> new URL, for Hive posts already imported
    sources = [(src, "foundation") for src in sorted(POSTS.glob("*.md"), key=url_first)]
    sources += [(src, "hive") for src in sorted(HIVE.glob("*.md"), key=url_first)]
    for src, section in sources:
        text = src.read_text(encoding="utf-8").lstrip("\n")
        m = FRONT.match(text)
        if not m:
            sys.exit(f"{src.name}: no +++ front matter")
        front, body = m.group(1), text[m.end():]
        meta = tomllib.loads(front)
        name = src.stem
        year = meta["date"].year

        # The URL the post has on blog.ethswarm.org today (Hugo's rules).
        if "url" in meta:
            old_path = "/" + meta["url"].strip("/") + "/"
        else:
            segment = meta.get("slug") or hugo_path(meta["title"])
            old_path = f"/{section}/{year}/{segment}/"
        old_path = old_path.lower() if "slug" in meta else old_path

        if section == "hive" and src.name in new_paths:  # the same post, already imported
            old_urls.setdefault(old_path, (OLD_BASE + quote(old_path, safe="/"), new_paths[src.name], name))
            continue

        # New slug: the old last segment, cleaned of characters that break URLs.
        slug = old_path.rstrip("/").split("/")[-1].replace("#", "")
        if len(slug) > MAX_SLUG:
            slug = slug[:MAX_SLUG].rsplit("-", 1)[0].rstrip("-.")
        if f"{year}/{slug}" in used_urls:  # two posts shared one old URL
            slug = name
        used_urls[f"{year}/{slug}"] = name

        # Drop Hugo-only keys (including multi-line arrays); slug is re-added below.
        lines, skipping = [], False
        for line in front.split("\n"):
            if skipping:
                skipping = "]" not in line
                continue
            if re.match(r"^(url|aliases|slug)\s*=", line) or (name in LIVE_DRAFTS and re.match(r"^draft\s*=", line)):
                skipping = line.count("[") > line.count("]")
                continue
            lines.append(line)
        if slug != name:
            lines.insert(0, f'slug = "{slug}"')
        if name in EDITOR_NOTES:
            body = EDITOR_NOTES[name] + "\n\n" + body
        for written, right in LINK_FIXES.get(name, {}).items():
            body = body.replace(f"]({written})", f"]({right})")
        body = BARE_DOMAIN.sub(r"](https://\1)", body)
        (OUT_POSTS / src.name).write_text("+++\n" + "\n".join(lines) + "\n+++\n" + body, encoding="utf-8")

        for ref in UPLOAD_REF.findall(front + body):
            rel = ref[len("/uploads/"):]
            (images if (UPLOADS / rel).is_file() else missing_images).add(rel)

        if not meta.get("draft") or name in LIVE_DRAFTS:
            new_path = f"/blog/{year}/{slug}/"
            new_paths[src.name] = new_path
            categories.update(meta.get("categories", []))
            # Hugo aliases are older URLs that still work on the live blog.
            for path in [old_path] + ["/" + a.strip("/") + "/" for a in meta.get("aliases", [])]:
                # One row per old URL: the post the old blog shows there (LIVE_OWNER), else the
                # first. A `#` is sent encoded (%23), as the old blog's own links do.
                if path in old_urls and LIVE_OWNER.get(path) != name:
                    continue
                old_urls[path] = (OLD_BASE + quote(path, safe="/"), new_path, name)

    # Links inside posts to an old blog address (/hive/…, /foundation/…) go to the new one.
    moved = {path: new for path, (_, new, _) in old_urls.items()}
    for post in OUT_POSTS.glob("*.md"):
        text = post.read_text(encoding="utf-8")
        new = OLD_LINK.sub(lambda m: m.group(1) + moved.get(m.group(2).removeprefix(OLD_BASE).rstrip("/") + "/", m.group(2)), text)
        if new != text:
            post.write_text(new, encoding="utf-8")

    # Images: start from an empty folder so renamed files do not linger.
    shutil.rmtree(OUT_UPLOADS, ignore_errors=True)
    OUT_UPLOADS.mkdir(parents=True)
    with ProcessPoolExecutor(max_workers=os.cpu_count()) as pool:
        renamed = dict(pool.map(convert, sorted(images)))
    for post in OUT_POSTS.glob("*.md"):
        text = post.read_text(encoding="utf-8")
        new = UPLOAD_REF.sub(lambda m: "/uploads/" + renamed.get(m.group(0)[len("/uploads/"):], m.group(0)[len("/uploads/"):]), text)
        if new != text:
            post.write_text(new, encoding="utf-8")

    # The blog home and category listings (/c/<category>/, also under /foundation/).
    listings = [("/", "/blog/"), ("/foundation/", "/blog/"), ("/hive/", "/blog/")]
    for category in sorted(categories):
        segment = hugo_path(category)
        listings += [(f"/c/{segment}/", f"/blog/{segment}/"), (f"/foundation/c/{segment}/", f"/blog/{segment}/")]
    rows = sorted(old_urls.values()) + [(OLD_BASE + quote(old, safe="/"), new, "") for old, new in listings]

    with REDIRECTS.open("w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f, lineterminator="\n")
        writer.writerow(["old_url", "new_path", "file"])
        writer.writerows(rows)

    # Vercel matches a source with or without its trailing slash via `{/}?`.
    redirects = [
        {
            "source": old[len(OLD_BASE):].rstrip("/") + "{/}?" if old != OLD_BASE + "/" else "/",
            "destination": NEW_BASE + quote(new, safe="/"),
            "permanent": True,
        }
        for old, new, _ in rows
    ]
    # Last, any other old address (the Chinese /zh/ posts, not carried over, and forms that
    # already 404 there today) goes to the blog home rather than a 404.
    redirects.append({"source": "/:path*", "destination": NEW_BASE + "/blog/", "permanent": True})
    VERCEL_REDIRECTS.write_text(json.dumps({"redirects": redirects}, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Same rules as for new images (e.g. scales down WebP that arrived oversized).
    subprocess.run(["node", "scripts/images.mjs"], cwd=ROOT, check=True)

    original = sum((UPLOADS / r).stat().st_size for r in images) / 1e6
    size = sum(p.stat().st_size for p in OUT_UPLOADS.rglob("*") if p.is_file()) / 1e6
    print(f"posts: {len([p for p in OUT_POSTS.glob('*.md') if not p.name.startswith('_')])}  images: {len(images)} ({original:.0f} MB -> {size:.0f} MB)  redirects: {len(rows)}")
    if missing_images:
        print(f"referenced but missing in the Hugo repo ({len(missing_images)}):")
        for rel in sorted(missing_images):
            print("  /uploads/" + rel)


if __name__ == "__main__":
    main()
