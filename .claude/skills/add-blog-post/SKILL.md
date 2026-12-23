---
name: add-blog-post
description: Add a new post to the ethswarm.org blog (/blog), with its banner from the Swarm social assets file in Figma, or change which posts are featured on the blog's front page. Use when asked to publish, add or draft a blog post (community call recaps, development updates, state of the network, release announcements, other announcements), to take a post's image from Figma, or to feature / unfeature a post. A Bee, bee-js or swarm-cli release post also adds the release to the Release Catalog.
---

# Add a blog post

The blog is served from this repo (www.ethswarm.org/blog, since the 28 Oct 2026 switch). The old
Hugo blog (`ethersphere/ethswarm-blog-hugo`) is no longer where posts are published.

Two jobs, often together:

- **A. Add a post**: Markdown file + banner (from Figma) in this repo.
- **B. Set the featured posts**: which posts fill the three pinned spots on `/blog/`.

Work on a feature branch (`feat/blog-<topic>`) from `origin/staging`. Commit locally; **push
only when Gasper says so**, then open a PR into `staging` and merge it with his OK. Going live is
a second PR, `staging` → `main`, which needs one approving review (Marko or darkobas2).

## Ask first (only what isn't already given)

1. The post text (file, doc or pasted), and its **title**.
2. **Publish date** (default: today).
3. **Category**: exactly one of `Development updates`, `Ecosystem`, `Events`, `Grants`,
   `Tutorials`. A community call recap is `Events`.
4. **Banner**: which frame in the social assets file (below), or an image they give you.
5. **Featured?** None, or one of the three spots below. If a spot is taken, say which post
   it replaces before changing it.

## A. Add the post

### 1. File name and URL

- File: `content/blog/<file-name>.md`, lower-case words joined by `-`.
- URL: `/blog/<year>/<file-name>/`; for a different ending add `slug = "…"`. Follow the
  series' pattern: recaps are file `swarm-community-call-<month>-<year>-recap.md` with
  `slug = "swarm-community-call-<day>-<month>-recap"` (e.g. `…-29-october-recap`).
- Check the name is free: `ls content/blog | grep <file-name>`.
- Keep the URL ending **at most 70 characters**: longer paths break the Swarm upload and
  `npm run build` fails on them.

### 2. Front matter (TOML, between `+++` lines)

```toml
+++
slug = "swarm-community-call-29-october-recap"
banner = "/uploads/scc-recap-october-2026.webp"
images = [ "/uploads/scc-recap-october-2026.webp" ]
categories = [ "Events" ]
date = 2026-11-02T00:00:00.000Z
description = "One or two sentences, taken from the post's own opening. Shown on cards, in search and in link previews."
title = "Swarm Community Call, 29 October – Recap"
+++
```

- `title`: as the author wrote it; recaps follow `Swarm Community Call, <day> <Month> – Recap`.
- `date`: ISO, UTC. A future date keeps the post hidden until a build after that date.
- `draft = true` hides the post everywhere.
- `categories`: one of the five above; anything else fails the build.
- `description`: don't write new copy. Use the opening sentence(s) of the post, or ask.
- `banner` and `images`: same path. The build also makes the 1200 × 630 link preview from it.
- `watch_label` + `watch`: a line of links under the description in the post's masthead, for an
  event recap's recording: `watch_label = "Watch the full … recording:"` and
  `watch = [ { label = "Stream over Swarm", href = "https://…" }, { label = "YouTube", href = "https://…" } ]`.
  Both or neither; the build fails on a link without a label or an https address.
- `banner_on_post = false`: for a one-off post whose banner is a title card (text in boxes, like
  the series banners). The banner stays on cards and link previews but is not repeated above the
  text. The series and Bee releases do this by themselves; a post with real artwork leaves it out.

### 3. Body

Plain Markdown after the closing `+++`. **Keep the author's text.** Only fix what is plainly
broken, and list every fix when you report back:

- links with spaces inside the brackets (`[text ](url)` → `[text](url)`), or glued to the next
  word (`](url)word`, `for[ 26 November]`);
- links to our own pages written as full URLs (`https://www.ethswarm.org/blog/…`) → site paths
  (`/blog/2026/bee-2-8-3-release/`), so they work on Swarm too;
- a missing full stop at the end of a paragraph.

Formatting:

- `##` / `###` headings become the "Jump to" list. Pasted headings often arrive as
  `## **Heading**`; earlier posts keep the bold, so leave it.
- Note box: `{{< admonition info >}}…{{< /admonition >}}`: `info`, `tip`, `warning`, `danger`,
  `note`. YouTube: `{{< youtube VIDEO_ID >}}`.
- Links to other posts: `/blog/<year>/<slug or file name>/`.

### 4. Banner from Figma

The banners are in Gasper's Figma file **"Swarm social assets — colour"**
(`uT5Yp2xX6PzptrdeLgGkXr`), page **Monthly series**: one row per series, one frame per month,
1462 × 860, named `<Series> — <Month>`:

- `Community call — <Month>` (the announcement) and `Community call recap — <Month>` (the recap)
- `Dev updates — <Month>`, `State of the Network — <Month>`, `Workshops — <Month>`, `Events — <Month>`

Check the frame shows the right date before using it (the recap frame carries the call's day).

```bash
export FIGMA_TOKEN=…   # Gasper's token: in ../spindle/.env (FIGMA_TOKEN=…); never commit it
node scripts/figma-banner.mjs --list                                          # frame names
node scripts/figma-banner.mjs "Community call recap — October" scc-recap-october-2026
npm run images      # PNG → WebP (quality 90), front-matter links updated
```

Look at the exported PNG before going on. Images inside the post go the same way: full size into
`public/uploads/`, linked as `/uploads/<name>`, then `npm run images`.

**Name new images so they don't collide with the KEEP list** in `scripts/image-rules.mjs`: old
uploads linked from newsletters and old URLs, never converted (`0325.png`, `SCC102026.png`,
`scc0426.jpg`, `newsletter-…`, …). A new file matching it would stay a big PNG and fail the
500 KB check. `scc-recap-<month>-<year>`, `devupdate-<month>-<year>` are fine. After
`npm run images`, `git status` must show only your new files: if old uploads turn up as deleted
or converted, restore them (`git checkout -- public/uploads` and delete the stray `.webp`) and
check the KEEP list.

## B. Set the featured posts

Edit `content/blog/_index.md`:

```toml
featured = "posts/<file-name>.md"                   # big card at the top of /blog/
featured_secondary_first = "posts/<file-name>.md"   # left large card, below the first row
featured_secondary_second = "posts/<file-name>.md"  # right large card
```

- The value is the post's **file name** with `posts/` in front (not its URL).
- All three must be set to published posts, otherwise the build fails and names the key.
- The same post shouldn't be in two spots. Everything else on `/blog/` fills itself.
- The `*_blog = "foundation"` lines are leftovers from the old blog; leave them.

## Development updates: the row note

The category view lists each development update with a one-line note
(`content/blog-notes.json`, keyed by file). A new update shows its opening sentence until a note
is added there; ask for the line (about 70 characters), don't write it.

## Release posts: update the Release Catalog

A post announcing a Bee, bee-js or swarm-cli release (`bee-v2.8.4-release.md` and the like) ships with that release in the Release Catalog (`/release-catalog/`, `content/releases.json`), on the same branch.
Nothing adds releases by itself, so the release post is the reminder.

```bash
npm run releases              # adds every GitHub release newer than the newest in the file, as a draft
git diff content/releases.json
```

- It checks all three repos, so other releases since the last run turn up too (bee-js v14.0.0 came in with Bee v2.8.4). Keep them.
- Version, date and link come from GitHub. The bullets, `audience` and `breaking` are a first guess from the release note: read each note, fix them, and show Gasper the wording before committing.
- A pre-release notice doesn't need it: the script skips release candidates and the tag isn't out yet. Run it for the release post itself.
- Commit it separately from the post: `Release Catalog: bee v2.8.4, bee-js v14.0.0`.

## Check and commit

```bash
npm run check       # types, lint, design rules, images
npm run build       # fails on bad front matter, category, featured key or a long path
```

Restart the dev server (`rm -rf .next/dev && npm run dev`) and open `http://localhost:3000/blog/`
and the post's URL: the card and banner on `/blog/`, the "Jump to" list, the internal links.

```bash
git add content/blog/<file-name>.md public/uploads/<banner>.webp content/blog/_index.md
git commit -m "Blog: <title>"      # the hook runs the image step again; it should find nothing
```

Report back: the post's local URL, the banner frame used, every text fix you made, what (if
anything) is now featured and what it replaced, and that nothing is pushed yet.
For a release post, also list the releases added to the Release Catalog and which bullets you changed.
