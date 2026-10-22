---
name: add-blog-post
description: Add a new post to the ethswarm.org blog (/blog), or change which posts are featured on the blog's front page. Use when asked to publish, add or draft a blog post, or to feature / unfeature a post.
---

# Add a blog post

Two jobs, often together:

- **A. Add a post** — Markdown file + images in this repo.
- **B. Set the featured posts** — which posts fill the three pinned spots on `/blog/`.

Work on the `staging` branch. Commit locally; **push only when Gasper says so**.

> **Before the switch to ethswarm.org/blog:** the live blog is still `blog.ethswarm.org`
> (repo `ethersphere/ethswarm-blog-hugo`). Until then, publish there as before and bring
> the post over with `python3 scripts/import-blog.py`. Use this skill directly once the
> blog is served from this repo.

## Ask first (only what isn't already given)

1. The post text (file, doc or pasted), and its **title**.
2. **Publish date** (default: today).
3. **Category** — exactly one of: `Development updates`, `Ecosystem`, `Events`, `Grants`,
   `Tutorials`.
4. **Banner image** (and any images in the text).
5. **Featured?** — none, or one of the three spots below. If a spot is taken, say which
   post it replaces before changing it.

## A. Add the post

### 1. File name and URL

- File: `content/blog/<file-name>.md`, lower-case words joined by `-`, from the title
  (e.g. `swarm-community-call-24-september-recap.md`).
- URL: `/blog/<year>/<file-name>/`. For a different URL ending, add `slug = "…"`.
- Check no post already uses that year + name: `ls content/blog | grep <file-name>`.
- Keep the URL ending (file name, or `slug`) **at most 70 characters**: longer paths break
  the Swarm upload, and `npm run build` fails on them.

### 2. Front matter (TOML, between `+++` lines)

```toml
+++
title = "Swarm Community Call, 24 September – recap"
date = 2026-09-24T00:00:00.000Z
description = "One or two sentences. Shown on cards and in search/social previews."
categories = [ "Events" ]
banner = "/uploads/scc-2609-recap.png"
images = [ "/uploads/scc-2609-recap.png" ]
+++
```

- `title`: **sentence case** (capitalise the first word and proper nouns only: Swarm,
  Bee, ETHPrague…).
- `date`: ISO, UTC. A future date keeps the post hidden until a build after that date.
- `draft = true` hides the post everywhere; remove it (or set `false`) to publish.
- `categories`: one of the five above — anything else fails the build.
- `banner` and `images`: same path.
- The banner is also the post's link preview on X, LinkedIn, Slack, …: the build makes a
  1200 × 630 JPG of it (`scripts/og-images.mjs`, `lib/og.ts`). Nothing to do by hand; keep the
  banner's text and logo clear of its top and bottom edge, where that crop cuts a little.

### 3. Body

Plain Markdown after the closing `+++`.

- `##` / `###` headings, sentence case. They become the "Jump to" list.
- Note box: `{{< admonition info >}}…{{< /admonition >}}` — types `info`, `tip`,
  `warning`, `danger`, `note`.
- YouTube: `{{< youtube VIDEO_ID >}}`.
- Links to other posts: `/blog/<year>/<file-name>/`.
- Writing rules: American English; "Swarm Foundation" for the organisation, "Swarm" for
  the network; never token price or investment framing; plans are "goals", not facts.

### 4. Images

- Put them in `public/uploads/` **at full size**, with a clear name
  (`scc-2609-recap.png`), and link them as `/uploads/<name>`.
- Compression is automatic: the pre-commit hook runs `npm run images` (PNG/JPG over
  300 KB or wider than 2400px → WebP, links updated). You can run it yourself first to
  see the result.

## B. Set the featured posts

Edit `content/blog/_index.md` — same keys as the old blog:

```toml
featured = "posts/<file-name>.md"                   # big card at the top of /blog/
featured_secondary_first = "posts/<file-name>.md"   # left large card, below the first row
featured_secondary_second = "posts/<file-name>.md"  # right large card
```

- The value is the post's **file name** with `posts/` in front (not its URL).
- All three must always be set, to published posts — otherwise the build fails and says
  which key is wrong.
- The same post shouldn't be in two spots.
- Everything else on `/blog/` fills itself: newest posts, and the "Development updates"
  band.
- The `*_blog = "foundation"` lines are leftovers from the old blog; leave them.

To only change featured posts (no new post), do B alone.

## Check and commit

```bash
npm run images      # optional; the commit hook does it anyway
npm run check       # types, lint, design rules, images
npm run build       # fails on a bad front matter, category or featured key
```

Then look at it: `npm run dev` → `http://localhost:3000/blog/` and the post's URL. Check
the card, the banner, the "Jump to" list and any featured spot you changed.

Commit on `staging`:

```bash
git add content/blog/<file-name>.md content/blog/_index.md
git commit -m "Blog: add <short title>"      # the hook compresses images first
```

Report back: the post's local URL, what (if anything) is now featured and what it
replaced, and that nothing is pushed yet.
