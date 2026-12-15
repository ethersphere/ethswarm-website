# CLAUDE.md

Guidance for Claude Code (claude.ai/code) in this repository.

## Project

The new ethswarm.org: Swarm Foundation's website, redesigned and rebranded. Launch
22 October 2026 (Devcon). Built on the same foundation as the current site
(`ethersphere/ethswarm-nextjs`): Next.js Pages Router, React, TypeScript, Tailwind 4,
statically exported so it can be served from Swarm.

Design source: Figma file `Z8nkUZAiAYxtj3Vpr5Pnc5` (Lo-fi wireframes page). Design
instructions arrive as comments in that file.

`AGENTS.md` is for other coding agents: it points them here.
Its Next.js upgrade block is written by `next dev` (`experimental.agentUpgrade`); don't edit it, and commit the change when a Next.js upgrade rewrites it.

## Commands

```bash
npm run dev        # dev server at http://localhost:3000
npm run build      # static export to /out
npm run check      # typecheck + lint + token check — run before every commit
npm run test:e2e   # browser tests on out/ (build first), at a root and under /bzz/<hash>/
npm run test:external  # links to other sites (slow, they flake; read the report)
```

CI runs `test:e2e` on every pull request into `staging` and `main` (`.github/workflows/check.yaml`,
job `e2e`): every page and link, links to a spot on a page landing in view (not under the
sticky header), the clicks that matter. A failure blocks the merge; the report is the
`playwright-report` artifact. `test:external` runs Mondays and on demand
(`external-links.yaml`); it fails only on a dead link on the site's own pages, and lists dead
links in old blog posts and sites that refuse robots in its `external-links` artifact.

Point the browser tests at a deployed copy with `BASE_URL`, e.g.
`BASE_URL=https://ethswarm-website-staging.vercel.app/ npm run test:e2e`. The first run on
a machine needs the browser: `npx playwright install chromium`.

## Hard rules

- **Swarm path limit.** The Swarm upload rejects file paths over 100 characters.
  `npm run build` checks it (`scripts/check-out-paths.mjs`); the build ID is fixed to `b`
  and blog URL endings are at most 70 characters to stay under it.
- **Static only.** `output: "export"`: no API routes, no server-side rendering at request
  time, no Next image optimization, no middleware. Everything must work as plain files.
- **Works at any path.** The site must work at a root and under `/bzz/<hash>/`; see
  "Links and paths" below. `npm run build` fails otherwise.
- **Tokens only.** Colours, fonts and type styles are defined in `styles/tokens.css` and
  nowhere else (`npm run check` fails on a hard-coded colour). Token names are the Figma
  role names of the dark design system (node 7363:533) with `/` written as `-`:
  `bg/page` → `bg-bg-page`, `text/secondary` → `text-text-secondary`,
  `line/default` → `border-line-default`, `accent/default` → `text-accent-default`, …
  Each Figma text style is one utility: `type-h1`, `type-body`, `type-label`, `type-action`, …
  Tailwind's default palette is switched off, so `text-gray-500` and friends do nothing.
- **Fonts are self-hosted** in `styles/fonts/` (declared in `styles/fonts.css`). Never load
  fonts from Google or another CDN.
- **Live data never lies.** Figures fetched in the browser show a fixed-size placeholder
  while loading, a dash and an "unavailable" state on failure, time out after 8 s, and the
  page still reads correctly with JavaScript off. Never show a made-up or stale number.
  One exception, on purpose: the Landing "Last 24 hours" figures come from
  `sla.ethswarm.org/api/v1/all`, which returns its whole ~23 MB history, so they are read
  at build time (`lib/sla/load.ts`); the time they were measured is not shown, as the frames
  have none (Gasper, 24 Oct), so they are only as fresh as the last deploy. Don't move
  them to a browser fetch unless that server gets a "latest values" route.
- **Content written once.** Anything shown on more than one page (projects, use cases,
  FAQs) lives in one file and is referenced, never copied.
- **Analytics off by default.** Matomo loads only when `NEXT_PUBLIC_MATOMO_SITE_ID` is set.
  Only the live build sets it (site 4); previews and local builds must not.
- **Never write to the `swarm-homepage` feed.** Publishing to Swarm is handled by ops.
- **Packages:** check any new dependency before installing; pin exact versions.

## Content

- `content/releases.json` — the Release Catalog (bee, bee-js, swarm-cli). Checked at build
  time by `lib/releases/load.ts`; a bad entry fails the build. Carried over from the
  standalone `swarm-release-catalog` page, with the 2026-09 accuracy review applied
  (ethersphere/DevRel#923). Repo keys match the review spreadsheet: `bee`, `bee-js`,
  `swarm-cli`.
  **New releases:** run by hand, nothing watches for them. `npm run releases`
  (`scripts/fetch-releases.mjs`) adds every release newer than the newest one in the file
  as a draft: version, date and link are facts, the bullets, audience and breaking flag are
  a first guess from the release note. Read the note, fix them, and show Gasper the wording
  before committing.
  Run it whenever a release post for bee, bee-js or swarm-cli goes on the blog, on the same branch (see the `add-blog-post` skill).
- `content/faqs.json` — every FAQ, written once. Each lists the `pages` it appears on;
  `<FaqSection page="/…" />` shows the ones for that page. Answers are paragraphs of plain
  text with `[label](https://…)` links. Seeded from spindle `knowledge/faq.md`.
- `content/where-to-go-next.json` — per page: title, optional description, background
  `tone`, and 4 cards (`label`, `href`, `text`, `link`; 2 where the others aren't built), transcribed from that
  page's wireframe. Only pages whose wireframe has the section get an entry.
- Both are checked at build time: unknown pages or missing fields fail the build.

- `content/blog/` — the Foundation blog posts (Markdown, TOML front matter between `+++`),
  imported from `ethersphere/ethswarm-blog-hugo` with `python3 scripts/import-blog.py`.
  URL: `/blog/<year>/<slug or file name>/`. Drafts and future-dated posts are left out.
  Featured posts on /blog/ are set in `content/blog/_index.md`, same keys as the Hugo blog:
  `featured`, `featured_secondary_first`, `featured_secondary_second` = `"posts/<file>.md"`.
  Images live in `public/uploads/` as WebP (quality 90, max 2400px wide), committed with
  the posts (decided 24 Sep).
- `content/blog-notes.json` — the written one-liner (~70 characters) each series post shows in the
  category view's rows instead of its opening sentence, keyed by file in `content/blog/`. Kept out of
  the posts because the import rewrites them; a key with no post fails the build. A post without one
  falls back to its excerpt.
- **Adding a post or changing featured posts:** use the `add-blog-post` skill
  (`.claude/skills/add-blog-post/SKILL.md`).
  A release post also needs `npm run releases` for the Release Catalog.
- `content/book/book.json` — The Book of Swarm read online (`/book-of-swarm/<chapter>/`), with its
  figures in `public/book-of-swarm/fig/`. Written by `node scripts/import-book.mjs <dist/>` from the
  book's HTML build (ethersphere/the-book-of-swarm, branch html-build, "dist 2.zip"); the formulas
  are drawn as SVG then (MathJax, dev dependency), so the pages load no script and work on Swarm.
  Re-run it when the book changes; never edit the JSON by hand.
- `content/events.json` — the Events page (community calls, workshops), checked by
  `lib/events.ts`. The page features the next event and moves ended ones to Past events by
  itself. **Adding a call or its agenda:** use the `add-event` skill
  (`.claude/skills/add-event/SKILL.md`).
- `content/streams.json` — the streams from streamoverswarm.eth.limo (copied from its Swarm
  feed, posters in `public/images/events/streams/`). **Updating them:** `npm run streams`, via
  the `update-streams` skill (`.claude/skills/update-streams/SKILL.md`).
- **New blog images:** add them full size to `public/uploads/` and link them as usual
  (`/uploads/name.png`). The pre-commit hook (installed by `npm install`) runs
  `npm run images`, which converts PNG/JPG over 300 KB or wider than 2400px to WebP and
  updates the links; run it by hand any time. `npm run check` fails on any image over
  500 KB (PNG/JPG) or wider than 2400px. Rules live in `scripts/image-rules.mjs`. `docs/blog-redirects.csv` maps every live
  blog.ethswarm.org URL to its new path.
- `docs/papers-redirects.vercel.json` — the redirect block for papers.ethswarm.org's Vercel
  project at the switch: its home, each `/p/<paper>/` page and each PDF go to `/papers/` on
  www.ethswarm.org, anything else to `/papers/`. Hand-written: add a line when a paper's
  slug changes. New papers are added here (`data/papers.ts`), not in ethersphere/research-papers. `docs/blog-redirects.vercel.json` is the same list as a `redirects`
  block for the old blog's Vercel project. Both are rewritten by the import script.

## Links and paths

The site works wherever it is served from: at a root (ethswarm.org, Vercel,
`*.bzz.link`, `*.eth.limo`) **and** under a Swarm node or gateway path
(`localhost:1633/bzz/<hash>/`, `bzz.limo/bzz/<hash>/`). `npm run build` enforces it
(`scripts/check-paths-anywhere.mjs`), so a mistake fails the build, not the review.

How it works: after `next build`, `scripts/relativize-build.mjs` gives every page a
`<base href>` pointing at the site root (`../../` on `/blog/events/`), drops the leading
slash from Next's `/_next/…` tags, and writes a no-slash copy of each page (`blog.html`
next to `blog/index.html`), because `*.bzz.link` doesn't redirect `/blog` to `/blog/`.
The 404 page works out the site root at runtime. Vercel serves the same `out/` folder as
a static site (`vercel.json`), so Vercel and Swarm get identical files.

Rules:
- **Internal links:** always `import Link from "@/components/Link"`, written as a site
  path: `<Link href="/release-catalog/">`. Never `next/link` (client routing uses
  absolute paths) and never a raw `<a href="/…">`.
- **Anything else pointing at our own files or pages** (`<img src>`, a banner, a URL built
  in code): wrap it in `sitePath()` from `@/components/Link`, e.g.
  `sitePath("/uploads/x.webp")`. It drops the leading slash and adds the trailing slash
  to page paths.
- **Fragment links carry their page:** `sitePath(`/release-catalog/#releases-${year}`)`,
  never a bare `#id`. With `<base>` at the site root, a bare `#id` jumps to the home page.
- **CSS:** reference files relative to the CSS file, as `styles/fonts.css` does; never
  `url(/…)`.
- **Post content** (markdown): write `/uploads/…` and `/blog/…` as usual;
  `lib/blog/load.ts` rewrites them.
- **Don't use** client-side navigation (`router.push`), full URLs to our own pages
  (`https://ethswarm.org/…` inside the site), or server redirects.

## Adding a page

1. Build it from its Figma frame (the frames are the only source). Before writing code,
   read three things: the frame itself, the "IMPLEMENTATION — <page>" note beside it, and
   the annotations on the frame (destinations and "needs input" marks). The build issue
   repeats the main points but not all of them.
2. Write down what the frame leaves open, in `docs/missing-content.md`, under the page:
   a link with no destination, placeholder text (XXX, lorem ipsum), a label cut off, a
   layout that is not defined. Never fill a gap with a guess. A missing link is plain
   text, missing text is left out, and each gap becomes a question in the review issue.
   When the answer arrives, fill it in and delete the line.
3. Put the page's text and links in `data/<page>.ts`, so missing items are added in one
   place; anything shown twice is written once there.
4. Create `pages/<name>/index.tsx` (or `pages/<name>.tsx`; `trailingSlash` builds both as
   `<name>/index.html`). Keep URL segments short: file paths must stay under 100
   characters.
5. Use `@/components/Link` and `sitePath()` for every internal link and file (above).
6. `npm run build` must pass: it checks paths at a root and under `/bzz/<hash>/`. The
   "page not built yet" warning for this page disappears once it exists.
7. Check it in the browser against the frame at 1440, then at 1280, 1024 and 768 px, and
   under a node or gateway path if it adds anything path-related (scripts, fonts,
   fetched files). Where the frame defines 1440 only, narrower widths must not break,
   but don't invent a phone layout: record it as missing.
8. Add the page to `PAGES` in `tests/pages.spec.ts`; the link check finds it by itself.
   If the page was in `tests/known-gaps.ts` (linked before it was built), delete it there.

## Layout

- **One content column.** Every section's content sits in `<Container>` (1160px, the
  column the logo and the search box line up with in Figma). Never set a page-level
  max-width of your own; backgrounds can run full width, content cannot.

## Branches

- **`feat/<topic>`** — all work happens on a feature branch, committed locally.
- **`staging`** — when a feature is ready for review, it is merged into `staging` and pushed,
  **only with Gasper's OK**. Every push runs CI and deploys (Vercel review + Swarm staging
  feed), so small in-between changes stay on the feature branch.
- **`main`** — once Andrea confirms `staging` is OK, Gasper merges `staging` into `main`;
  CI then publishes `main` (Vercel production + Swarm).
- Never commit to `staging` or `main` directly, and never push without asking.
- **Preview without touching staging:** push the feature branch and open a draft PR into
  `staging`. CI checks it and Vercel builds a preview; staging and the Swarm feed stay
  unchanged until the PR is merged.

## Commits

- No `Co-Authored-By` trailer.
- Before committing UI changes, check the page at 1280, 1024 and 768 px wide.
