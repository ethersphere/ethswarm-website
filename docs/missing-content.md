# What is still missing, page by page

Things the Figma frames leave open: no destination, placeholder text, no layout below
1440. Nothing here is guessed in the build. A missing link is plain text, missing text is
left out, and the question goes to the designer in the review issue. When an item
arrives, fill it in at the place named and delete the line.

Last updated: 10 Oct 2026.

## Every hi-fi page

| Missing | Where it shows | Fill in |
|---|---|---|
| Layout below 1440 (tablet, phone) | Grants, Collaborations and the blog: sections stack; on a phone the hero text runs over the artwork | the page's components |
| Wide-screen treatment (above 1440) | hero artwork and its shading scale up together; the text stays in the column | the page's hero component |
| Role name for the rule colour `#D2D9D4` | tapering rules (above the footer, under heroes) | `styles/tokens.css` (`light-horizon`) |
| Pages linked but not built: Vision, Inside Swarm, Tokenomics, Developer Hub, Research Hub, Events | menu, Where to go next, Grants "Bounties" row | `pages/` |

## Release Catalog (`/release-catalog/`, #9)

Nothing missing. Open with the designer: the look at 2560 (see above).

## Grants & Funding (`/grants/`, #11)

| Missing | Now | Fill in |
|---|---|---|
| Hero button label (Figma cuts it off at "Pitch your idea on Dis") | "Pitch your idea on Discord" | `components/grants/Hero.tsx` |
| Links for "Discord" (step 3) and "grant form" (step 4) in How to apply; the grant form URL | plain text | `data/grants.ts` (`steps`) |
| Ambassador programme page | row is plain text, no chevron | `data/grants.ts` (`otherWays`: add `href`) |
| Geist Bold for "Grantees are expected to be resourceful." | medium weight | `styles/fonts.css`, `components/grants/Support.tsx` |
| Which Discord link everywhere (frame: discord.gg/wdghaQsGq5, footer: discord.ethswarm.org) | each as designed | `data/grants.ts`, `data/footer.ts` |
| Search description supplied by the designer | ours | `pages/grants.tsx` |

## Collaborations (`/collaborations/`, #10)

| Missing | Now | Fill in |
|---|---|---|
| Destinations for the rows under "Rebuilding the client": Vertex, weeb-3, Bee-wasm, Mobile node, Gateway node ("Repo on GitHub") | plain text, no label or chevron | `data/collaborations.ts` (`clients`: add `href`) |
| Freedom Browser destination ("to be decided") | plain text | same |
| Destinations for "What's about to ship": Swarm Mobile ("Repo on GitHub"), SwarmID and Swarm in the browser ("Demo video") | plain text | `data/collaborations.ts` (`horizon`: add `href`) |
| Destination of the hero button "Pitch your idea" | Discord invite, as on Grants | `components/collaborations/Hero.tsx` |
| Anythread, Shtuka Email, X402: role, tag, description, "In context" | card shows name and link only | `data/collaborations.ts` (`categories`) |
| Fair Food Data, Source Link: description, "In context" | left out | same |
| Fair Data Society: "In context" | left out | same |
| bChan, SwarmID, DeBoot / Uncloud: destination | name without link | same (add `href`) |
| Where the left chevron of the tab strip sits (absent in the frame) | at the strip's left edge, over the tabs | `components/collaborations/CategoryBrowser.tsx` |
| Current content for "This month in the ecosystem" and the dates under "What's about to ship" (frame has Jan–Mar 2026) | as in the frame | `data/collaborations.ts` (`thisMonth`, `horizon`) |
| Search description supplied by the designer | ours | `pages/collaborations.tsx` |

## Blog (`/blog/`, #14)

The blog frames carry no annotations, so no link has a recorded destination.

| Missing | Now | Fill in |
|---|---|---|
| Categories: the frames show All, Development updates, Events, Foundation, Research; our posts are tagged Development updates, Ecosystem, Events, Grants, Tutorials | filter row shows our real categories | `lib/blog/types.ts` (`CATEGORIES`), post front matter |
| How the archive is reached (the frames show no paging) | numbered pages stay: under "Recent" on the index, and on categories without series | `lib/blog/pages.ts`, `components/blog/Pagination.tsx` |
| Destinations of "All reports / updates / recaps" and "Earlier reports / updates" | the category that lists the series, and its page 2 | `pages/blog/index.tsx` (`seriesHome`), `pages/blog/[...path].tsx` |
| Category address: the note says `/c/development-updates` | `/blog/development-updates/` | `pages/blog/[...path].tsx` |
| Layout of categories other than Development updates; their masthead copy | same layout, heading "Recent", no masthead line | `pages/blog/[...path].tsx` (`ABOUT`) |
| Where the dot band goes in a post of any length | once, before the section heading nearest the middle, in posts with three or more sections | `lib/blog/load.ts` (`inParts`) |
| Where an older post's own cover sits, and which posts count as older | top of the article; hidden on series posts and Bee release posts | `pages/blog/[...path].tsx` (`templated`) |
| How the four "Read more" cards are chosen, and their label lines | three nearest posts of the same category, plus the category index | `lib/blog/load.ts` (`relatedTo`), `pages/blog/[...path].tsx` |
| Link label on the featured card (frame: "Read the release notes →") | "Read the post →" | `pages/blog/index.tsx` |
| Copy position on index and category mastheads: frames have 346 below the menu, the note says 240 everywhere | 346, as the frames | `components/blog/Masthead.tsx` |
| One-line summaries for the monthly update list (the frame has short hand-written lines) | the post's description, cut to one line | post front matter, `components/blog/Strands.tsx` |
| Masthead artwork per category (one artwork designed) | the same artwork on every category | `components/blog/Masthead.tsx` |
