# CLAUDE.md

Guidance for Claude Code (claude.ai/code) in this repository.

## Project

The new ethswarm.org: Swarm Foundation's website, redesigned and rebranded. Launch
22 October 2026 (Devcon). Built on the same foundation as the current site
(`ethersphere/ethswarm-nextjs`): Next.js Pages Router, React, TypeScript, Tailwind 4,
statically exported so it can be served from Swarm.

Design source: Figma file `Z8nkUZAiAYxtj3Vpr5Pnc5` (Lo-fi wireframes page). Design
instructions arrive as comments in that file.

## Commands

```bash
npm run dev        # dev server at http://localhost:3000
npm run build      # static export to /out
npm run check      # typecheck + lint + token check — run before every commit
```

## Hard rules

- **Swarm path limit.** The Swarm upload rejects file paths over 100 characters.
  `npm run build` checks it (`scripts/check-out-paths.mjs`); the build ID is fixed to `b`
  and blog URL endings are at most 70 characters to stay under it.
- **Known limitation (fix after Devcon):** the site only works when served at a root
  (swarm.eth.limo, *.bzz.link, the domain), not through a node or gateway path
  (`localhost:1633/bzz/<hash>/`): paths are absolute. Same as the current site. Don't add
  workarounds piecemeal; it is planned as one piece of work.
- **Static only.** `output: "export"`: no API routes, no server-side rendering at request
  time, no Next image optimization, no middleware. Everything must work as plain files.
- **Keep a future Swarm version possible.** Swarm serves the site from a sub-path; avoid
  anything that makes that harder (hard-coded absolute URLs to our own pages, server
  redirects).
- **Tokens only.** Colours, fonts and type styles are defined in `styles/tokens.css` and
  nowhere else (`npm run check` fails on a hard-coded colour). Token names match the Figma
  variables exactly: `bg-page-bg`, `text-text-secondary`, `border-border`, `bg-accent`, …
  Each Figma text style is one utility: `type-h1`, `type-body`, `type-label`, …
  Tailwind's default palette is switched off, so `text-gray-500` and friends do nothing.
- **Fonts are self-hosted** in `styles/fonts/` (declared in `styles/fonts.css`). Never load
  fonts from Google or another CDN.
- **Live data never lies.** Figures fetched in the browser show a fixed-size placeholder
  while loading, a dash and an "unavailable" state on failure, time out after 8 s, and the
  page still reads correctly with JavaScript off. Never show a made-up or stale number.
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
- `content/faqs.json` — every FAQ, written once. Each lists the `pages` it appears on;
  `<FaqSection page="/…" />` shows the ones for that page. Answers are paragraphs of plain
  text with `[label](https://…)` links. Seeded from spindle `knowledge/faq.md`.
- `content/where-to-go-next.json` — per page: title, optional description, background
  `tone`, and exactly 4 cards (`label`, `href`, `text`, `link`), transcribed from that
  page's wireframe. Only pages whose wireframe has the section get an entry.
- Both are checked at build time: unknown pages or missing fields fail the build.

- `content/blog/` — the Foundation blog posts (Markdown, TOML front matter between `+++`),
  imported from `ethersphere/ethswarm-blog-hugo` with `python3 scripts/import-blog.py`.
  URL: `/blog/<year>/<slug or file name>/`. Drafts and future-dated posts are left out.
  Featured posts on /blog/ are set in `content/blog/_index.md`, same keys as the Hugo blog:
  `featured`, `featured_secondary_first`, `featured_secondary_second` = `"posts/<file>.md"`.
  Images live in `public/uploads/` as WebP (quality 90, max 2400px wide), committed with
  the posts (decided 24 Sep).
- **Adding a post or changing featured posts:** use the `add-blog-post` skill
  (`.claude/skills/add-blog-post/SKILL.md`).
- **New blog images:** add them full size to `public/uploads/` and link them as usual
  (`/uploads/name.png`). The pre-commit hook (installed by `npm install`) runs
  `npm run images`, which converts PNG/JPG over 300 KB or wider than 2400px to WebP and
  updates the links; run it by hand any time. `npm run check` fails on any image over
  500 KB (PNG/JPG) or wider than 2400px. Rules live in `scripts/image-rules.mjs`. `docs/blog-redirects.csv` maps every live
  blog.ethswarm.org URL to its new path.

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

## Commits

- No `Co-Authored-By` trailer.
- Before committing UI changes, check the page at 1280, 1024 and 768 px wide.
