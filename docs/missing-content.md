# What is still missing, page by page

Things the Figma frames leave open: no destination, placeholder text, no layout below
1440. Nothing here is guessed in the build. A missing link is plain text, missing text is
left out, and the question goes to the designer in the review issue. When an item
arrives, fill it in at the place named and delete the line.

Last updated: 14 Oct 2026 (Andrea's answers on #8, #12, #13 and #15, 13 Oct; links from her
link inventory, #20, 14 Oct).

Phone and tablet layouts are not part of this round (desktop first, Andrea, 13 Oct).
Items marked *content* are not design questions: they need the content side (copy deck,
whoever maintains the project list, comms).

## Every hi-fi page

| Missing | Where it shows | Fill in |
|---|---|---|
| Layout below 1440 (tablet, phone): after launch | sections stack; on a phone the hero text runs over the artwork | the page's components |
| Wide-screen treatment (above 1440): Andrea asked for a 2560 screenshot on #12 | hero artwork and its shading scale up together; the text stays in the column | the page's hero component |
| Pages linked but not built: Tokenomics, Developer Hub, Run a Node, Research Hub, Events | menu, Where to go next, Landing and story links (#20) | `pages/` |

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
| "Watch the demo" on SwarmID and Swarm in the browser: their Media Archive entries (Andrea, 19 Oct); the Media Archive is not built | no link | `data/collaborations.ts` (`horizon`) |
| *Content:* destinations for SwarmID and Swarm in the browser ("Demo video"; none found, #20) | plain text, no hover | `data/collaborations.ts` (`horizon`: add `href`) |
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

Links from Andrea's link inventory (#20). Developer Hub and Run a Node are not built yet,
so "Build on Swarm", "Become a peer" and the Development rows lead to the 404 page for now.

| Missing | Now | Fill in |
|---|---|---|
| Hero primary CTA "needs white edge light" (annotation): no edge light drawn in the frame or the CTA component yet | plain orange button | `components/Cta.tsx` |
| *Content:* the "Full use case (PDF)" files for the 11 stories (#20: `/papers/<use case>.pdf`) | left out | `data/possibility.ts` (`pdf`) |
| *Content:* the Book of Swarm PDF ("Read the book", #20: `/papers/book-of-swarm.pdf`) | drawn as a button, not a link | `data/landing.ts` (`book`) |
| *Content:* Swarm news: headlines, authors, dates, images (all placeholders), and where the items come from (comms, #20) | section left out | new `components/landing/News.tsx` |
| Story 4–8 answers are `text/secondary` in the component, stories 1–3 `text/primary` | all `text/primary`, as story 1 | `components/landing/WhyCarousel.tsx` |
| "Last 24 hours" figures are captured at build (sla.ethswarm.org sends its whole 23 MB history); the frame has no place for their time | the time follows the label, muted | `components/landing/Telemetry.tsx` |
| Hover on the eight progress segments and the possibility register rows (not defined) | segments none; rows brighten their label | `components/landing/WhyCarousel.tsx`, `components/sections/Possibility.tsx` |
| Search description supplied by the designer | ours | `pages/index.tsx` |

## Inside Swarm (`/inside-swarm/`, #18)

| Missing | Now | Fill in |
|---|---|---|
| Media well colour behind the animations: the frame's "Media well" is bg/read, the animations are drawn on black | black (as drawn) | `components/sections/MediaSlot.tsx` |
| *Copy:* the animation notes question three texts: 02 Redundancy (Bee's default level is Medium, not None), 04 Sync (the copy mixes local redundancy, every neighbourhood node holds a copy, with erasure coding), 05 Retrieval (one chunk is not faster than a nearby server; the speed is parallel fetching and caching along the route) | frame text | `data/inside-swarm.ts` (`dataMoves.steps`) |
| Diagram viewer zoom and pan (State=Zoomed): the expand control opens the full diagram in a dialog; no zoom inside the well | fitted diagram, dialog | `components/sections/LeadStory.tsx` |
| Tokenomics page (linked from Incentive design and Where to go next) | link to `/tokenomics/`, page not built | `pages/` |
| Search description supplied by the designer | ours | `pages/inside-swarm.tsx` |

## Vision (`/vision/`, #17)

| Missing | Now | Fill in |
|---|---|---|
| *Content:* the six media (three graphics, a GIF, a video; one slot marked XXX is the story graphic area) | empty slots on bg/surface | `components/vision/Sections.tsx` (`MediaSlot`) |
| *Content:* the manifesto PDF ("Read the manifesto", #20: `/papers/manifesto.pdf`) | a button without a link | `data/vision.ts` (`manifesto`) |
| *Content:* the Blog card's description in Where to go next (XXX in the frame) | card without a description; links to /blog/ (#20 says blog.ethswarm.org, which this site replaces) | `content/where-to-go-next.json` |
| Historical roadmap (switched off in the frame) | not built | — |
| Search description supplied by the designer | ours | `pages/vision.tsx` |
