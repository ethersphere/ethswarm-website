# What is still missing, page by page

Things the Figma frames leave open: no destination, placeholder text, no layout below
1440. Nothing here is guessed in the build. A missing link is plain text, missing text is
left out, and the question goes to the designer in the review issue. When an item
arrives, fill it in at the place named and delete the line.

Last updated: 14 Oct 2026 (Andrea's answers on #8, #12, #13 and #15, 13 Oct).

Phone and tablet layouts are not part of this round (desktop first, Andrea, 13 Oct).
Items marked *content* are not design questions: they need the content side (copy deck,
whoever maintains the project list, comms).

## Every hi-fi page

| Missing | Where it shows | Fill in |
|---|---|---|
| Layout below 1440 (tablet, phone): after launch | sections stack; on a phone the hero text runs over the artwork | the page's components |
| Wide-screen treatment (above 1440): Andrea asked for a 2560 screenshot on #12 | hero artwork and its shading scale up together; the text stays in the column | the page's hero component |
| Pages linked but not built: Tokenomics, Developer Hub, Research Hub, Events | menu, Where to go next | `pages/` |

## Release Catalog (`/release-catalog/`, #9)

Nothing missing. Open with the designer: the look at 2560 (see above).

## Grants & Funding (`/grants/`, #11)

| Missing | Now | Fill in |
|---|---|---|
| Bounties row: back once the Events page exists | hidden | `data/grants.ts` (`otherWays`) |
| Ambassador row: back once the programme has a designed section | hidden | same |

## Collaborations (`/collaborations/`, #10)

| Missing | Now | Fill in |
|---|---|---|
| *Content:* destinations for the rows under "Rebuilding the client": Vertex, weeb-3, Bee-wasm, Mobile node, Gateway node ("Repo on GitHub") | plain text, no label, chevron or hover | `data/collaborations.ts` (`clients`: add `href`) |
| *Content:* Freedom Browser destination ("to be decided") | plain text | same |
| *Content:* destinations for "What's about to ship": Swarm Mobile ("Repo on GitHub"), SwarmID and Swarm in the browser ("Demo video") | plain text, no hover | `data/collaborations.ts` (`horizon`: add `href`) |
| *Content:* Anythread, Shtuka Email, X402: role, tag, description, "In context" | card shows name and link only | `data/collaborations.ts` (`categories`) |
| *Content:* Fair Food Data, Source Link: description, "In context" | left out | same |
| *Content:* Fair Data Society: "In context" | left out | same |
| *Content:* bChan, SwarmID, Wholesum Network ("the project's own site", no URL), DeBoot / Uncloud: destination | name without link | same (add `href`) |
| *Content:* current "This month in the ecosystem" and the dates under "What's about to ship" (frame has Jan–Mar 2026) | as in the frame | `data/collaborations.ts` (`thisMonth`, `horizon`) |
| "IN CONTEXT" labels are set in Inter 13/22 in the frame (Inter is not one of our fonts) | JetBrains Mono label, as before | `components/collaborations/CategoryBrowser.tsx` |

## Blog (`/blog/`, #14)

The blog frames carry no annotations, so no link has a recorded destination. Most of the
open points are editorial (Andrea, #15): content and comms decide them.

| Missing | Now | Fill in |
|---|---|---|
| *Content:* categories: the frames show All, Development updates, Events, Foundation, Research; our posts are tagged Development updates, Ecosystem, Events, Grants, Tutorials | filter row shows our real categories | `lib/blog/types.ts` (`CATEGORIES`), post front matter |
| *Content:* how the archive is reached (the frames show no paging) | numbered pages stay: under "Recent" on the index, and on categories without series | `lib/blog/pages.ts`, `components/blog/Pagination.tsx` |
| *Content:* destinations of "All reports / updates / recaps" and "Earlier reports / updates" | the category that lists the series, and its page 2 | `pages/blog/index.tsx` (`seriesHome`), `pages/blog/[...path].tsx` |
| *Content:* category address: the note says `/c/development-updates` | `/blog/development-updates/` | `pages/blog/[...path].tsx` |
| Masthead copy for categories other than Development updates (the shared template is right, Andrea) | heading "Recent", no masthead line | `pages/blog/[...path].tsx` (`ABOUT`) |
| *Content:* where a dot band falls in a post: decided per post as it is drafted | once, before the section heading nearest the middle, in posts with three or more sections | `lib/blog/load.ts` (`inParts`) |
| *Content:* how the four "Read more" cards are chosen, and their label lines | three nearest posts of the same category, plus the category index | `lib/blog/load.ts` (`relatedTo`), `pages/blog/[...path].tsx` |
| *Content:* link label on the featured card (frame: "Read the release notes →") | "Read the post →" | `pages/blog/index.tsx` |
| *Content:* one-line summaries for the monthly update list (the frame has short hand-written lines) | the post's description, cut to one line | post front matter, `components/blog/Strands.tsx` |
| *Content:* masthead artwork per category (one artwork designed; depends what the categories are for) | the same artwork on every category | `components/blog/Masthead.tsx` |

## Landing (`/`, #16)

No link on the frame has a recorded destination: no annotation, and the three register
rows' prototype links point at nothing. So every button and link shows without a link. Where a label names a page we haven't
built yet (Build on Swarm → Developer Hub, Become a peer → Run a Node, See what else is
being built → Collaborations, Read the manifesto → Vision, How it pays for itself →
Tokenomics), the link is added when that page exists; the rest are asked in the review issue.

| Missing | Now | Fill in |
|---|---|---|
| Destinations of the hero buttons "Read the manifesto" and "Build on Swarm" | drawn as buttons, not links | `data/landing.ts` (`hero`: add `href`) |
| Destinations of the four "Core principles" links (Who owns the commons?, Privacy on your terms, Become a peer, Read the full argument) | plain text, no chevron, no row hover | `data/landing.ts` (`principles`) |
| Destinations of the register rows (Vision / Architecture / Development) in each of the 11 stories; hover on them (not defined, the note says) | plain rows, no chevron | `data/possibility.ts` (`registers[].href`) |
| *Content:* the "Full use case (PDF)" files for the 11 stories | left out | `data/possibility.ts` (`pdf`) |
| "Read the book" and "See what else is being built" destinations | drawn as buttons, not links | `data/landing.ts` (`book`, `ecosystem`) |
| *Content:* Swarm news: headlines, authors, dates, images (all placeholders), and where the items come from (the filter row is Network / Events / Ecosystem / Media / All, not the blog's categories) | section left out | new `components/landing/News.tsx` |
| Story 4–8 answers are `text/secondary` in the component, stories 1–3 `text/primary` | all `text/primary`, as story 1 | `components/landing/WhyCarousel.tsx` |
| "Last 24 hours" figures are captured at build (sla.ethswarm.org sends its whole 23 MB history); the frame has no place for their time | the time follows the label, muted | `components/landing/Telemetry.tsx` |
| Hover on the eight progress segments and the possibility register rows (not defined) | none | `components/landing/WhyCarousel.tsx`, `components/sections/Possibility.tsx` |
| Search description supplied by the designer | ours | `pages/index.tsx` |

## Inside Swarm (`/inside-swarm/`, #18)

| Missing | Now | Fill in |
|---|---|---|
| *Content:* the eight animations (push sync, erasure coding, Kademlia routing, sync, retrieval, E2EE, ACT, feeds) | empty slots, labelled for screen readers | `components/sections/MediaSlot.tsx` (callers in `DataMoves.tsx`, `Privacy.tsx`) |
| Destinations of "Read it as vision / development" in the stories (chevrons in the frame) | plain rows, no chevron | `data/possibility.ts` (`registers[].href`) |
| *Content:* "Full use case (PDF)" files | left out | `data/possibility.ts` (`pdf`) |
| Diagram viewer zoom and pan (State=Zoomed): the expand control opens the full diagram in a dialog; no zoom inside the well | fitted diagram, dialog | `components/sections/LeadStory.tsx` |
| Tokenomics page (linked from Incentive design and Where to go next) | link to `/tokenomics/`, page not built | `pages/` |
| Search description supplied by the designer | ours | `pages/inside-swarm.tsx` |

## Vision (`/vision/`, #17)

| Missing | Now | Fill in |
|---|---|---|
| *Content:* the six media (three graphics, a GIF, a video; one slot marked XXX is the story graphic area) | empty slots on bg/surface | `components/vision/Sections.tsx` (`MediaSlot`) |
| Destinations of the four design-principle links (See a file split, Go inside Swarm, Privacy on your terms, How it pays for itself) and "Read the manifesto" | plain text / a button without a link | `data/vision.ts` (`principles`, `manifesto`) |
| "Read it as architecture / development" destinations in the stories | plain rows | `data/possibility.ts` |
| *Content:* the Blog card's description in Where to go next (XXX in the frame) | card without a description; links to /blog/ | `content/where-to-go-next.json` |
| Historical roadmap (switched off in the frame) | not built | — |
| Search description supplied by the designer | ours | `pages/vision.tsx` |
