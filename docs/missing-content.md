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
| *Content:* the post's "Where to go next" on paper (BLOG POST · 390 8090:10357, #52): its copy is placeholder (Andrea), and it has no 1440 frame | not built | `content/where-to-go-next.json`, `pages/blog/[...path].tsx` |

## Landing (`/`, #16)

Links from Andrea's link inventory (#20). Developer Hub and Run a Node are not built yet,
so "Build on Swarm", "Become a peer" and the Development rows lead to the 404 page for now.

| Missing | Now | Fill in |
|---|---|---|
| *Content:* Swarm news "Author" under each headline: blog posts have no author | left out | `components/landing/News.tsx` |
| Swarm news tabs: the frame's Network / Events / Ecosystem / Media / All are not our blog's categories | the blog's categories + All | `pages/index.tsx` (`newsTabs`) |
| Swarm news items: no hover state in the frame | none | `components/landing/News.tsx` |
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
| Historical roadmap (switched off in the frame) | not built | — |
| Search description supplied by the designer | ours | `pages/vision.tsx` |

## Run a Node (`/run-a-node/`, #24)

| Missing | Now | Fill in |
|---|---|---|
| "Recently connected" in the hero: the list of newly connected nodes exists only inside swarmscan.io (`/i/network/nodes/latest`, closed to other sites); asked the swarmscan author to publish it on api.swarmscan.io | "Recently active": the nodes that last proved their storage, from the public API (Gasper, 22 Oct) | `lib/live/recent.ts`, `components/run-a-node/Hero.tsx` |
| Economics wells: 548 × 250 in the frame; the two animations are drawn at 600 × 310, so at 548 wide they stand 283 tall | the animation's own ratio, as on Inside Swarm (#22) | `components/run-a-node/Economics.tsx` |
| Operator channel ("Join the channel" ×2, "Meet the operators"): channel ID from a Discord admin (#20) | the Discord invite | `data/run-a-node.ts` (`OPERATOR_CHANNEL`) |
| Field-note reference links still reading "Reference": both under "What happens if the node goes offline", both under "VPS or bare metal", the second under "Should I run one node or several" | left out | `data/run-a-node.ts` (`notes`) |
| Field-note link "Staking troubleshooting": no destination in #20 | drawn as a link, not linked | `data/run-a-node.ts` (`notes.mistakes`) |
| Field-note links "Staking docs" and "Staking docs (reserve doubling, stake strategy)": not in #20; linked to the staking docs page the Staking resource row uses | staking docs | `data/run-a-node.ts` (`notes`) |
| State of the Network links: the frame links the blog category page on blog.ethswarm.org, which this site replaces | blog.ethswarm.org category page | `data/run-a-node.ts` |
| Bold in the frame (resource profile labels in Geist Bold, resource tag hover in JetBrains Mono Bold): only 400–500 are self-hosted | Medium | `styles/fonts.css` |
| Persona rows: #20 says "one at a time"; the implementation note and the Open state frame show all four open together | each opens on its own, several can be open | `components/run-a-node/Personas.tsx` |
| Responsive intent below 1440 (#24) | columns stack below 768; no phone layout designed | — |
| Search description supplied by the designer | ours | `pages/run-a-node.tsx` |

## Tokenomics (`/tokenomics/`, #25)

| Missing | Now | Fill in |
|---|---|---|
| Bandwidth price: no single figure. Bee prices bandwidth through the SWAP price oracle (Gnosis `0xA57A…bd94`, `getPrice()`: 100,000 PLUR per accounting unit) at `(32 − proximity) × 10,000` units a chunk, so per GB it runs from ~0.026 BZZ (closest peer) to ~0.84 (farthest). Andrea (#29): stakeholders want this figure, so it needs working out: a representative figure for a typical retrieval, with the range noted if it has to be one | dash, "unavailable" | `components/tokenomics/Glance.tsx`, `lib/live/sources.ts` |
| Redistribution pot reads swarmscan's latest reward, as the current Get BZZ page does; Run a Node shows the same figure as "Last paid to one node" | live | `components/tokenomics/Glance.tsx` |
| "CoW Swap (xDAI)": the label says xDAI, the current page's link opens CoW Swap on Ethereum (WETH to BZZ) | label and link as on the current page | `data/tokenomics.ts` |
| BZZ address: the current page's swap widget passes `0xdBF3…68da` (xBZZ on Gnosis) on Ethereum, where there is no contract; checked on-chain 19 Oct | swap panel uses BZZ on Ethereum, `0x1906…F8Cb` (16 decimals) | `data/tokenomics.ts` |
| Field-note reference links still reading "Reference" (both under the first question, the second under the second) | left out | `data/tokenomics.ts` (`fieldNotes`) |
| Swap panel: the frame draws a 448 × 437 picture; the real CoW Swap widget needs more height | 448 × 560 | `components/tokenomics/GetBzz.tsx` |
| *Copy:* "uploaders" vs "publishers" (with the copy reviewers) and the withdrawable-stake line in *Next on the roadmap* (#25) | frame text | `data/tokenomics.ts` |
| "Try Swarm" goes to the Access page, not built yet | link to `/access/` | — |
| Responsive intent below 1440 (#25: desktop only) | columns stack below 768 | — |
| Search description supplied by the designer | ours | `pages/tokenomics.tsx` |

## Access (`/access/`, #28)

| What | Built as | Where |
|---|---|---|
| In-browser clients: no destination until those clients ship (#28) | "—" as plain text, no mark, no hover | `data/access.ts` (`browser`) |
| Direct access intro: "store, retrieve and share" flagged by Andrea, "upload, download and share" suggested; copy signed off (#28) | as written | `data/access.ts` (`direct`) |
| Nook: no description beyond "Independently built", on the copy owner's instruction (#28) | as written | `data/access.ts` |
| The callout on node operation and Swarm Desktop: unresolved between design and copy (#28) | as written | `data/access.ts` (`direct.note`) |


## Developer Hub (`/developer-hub/`, #23)

| What | Built as | Where |
|---|---|---|
| Swarmy: its maturity reads "??", not settled (#23) | no label; shown under All only | `data/developer-hub.ts` (`dApps`) |
| Beekeeper, Etherproxy, IPFS: descriptions read XXX (implementation note) | name and links only | `data/developer-hub.ts` (`tools`) |
| "See what's live": the note says it scrolls to Build with; the link inventory (#20) says `/collaborations/` | scrolls to Build with | `data/developer-hub.ts` (`hero`) |
| Catalog links with no destination yet (devrel / ecosystem projects, #20). Open: bChan, OpenStreetMap on Swarm, Multimedia streaming & chat, Shiny App, StorageBeat, Chat, Identity Management, Forum, Key-Value Store, File Manager, Streaming, Bee‑wasm, Mobile node, weeb-3, Vertex. Code: OpenStreetMap on Swarm, Swarmy, Shiny App, Identity Management, Forum, Key-Value Store | the label in muted text, no mark, not a link | `data/developer-hub.ts` |
| SwarmScan Code: the inventory says hidden, "do not build" (only public repo is from 2021); the frame shows it | Open only | `data/developer-hub.ts` (`tools`) |
| Swarm Desktop and Beeport Open (dApps), Swarm Desktop Open (Clients): no row in the inventory | the Desktop docs introduction and beeport.ethswarm.org, as on Access | `data/developer-hub.ts` |
| Devcon.buzz Open: the inventory notes devcon.buzz now redirects to the Budapest Blockchain Week app | devcon.buzz, as the inventory gives | `data/developer-hub.ts` (`dApps`) |
| Clients, Bee: its description starts "A Swarm node wrapped in a desktop app", the Swarm Desktop card's text | as written | `data/developer-hub.ts` (`clients`) |
| Layout below 1440 not defined (#23) | stacks; the catalog band is sticky from 1024 up only | |
| Story card's Build state switch (Claimed / Yours to take): on this frame it is filled (bg/surface, no outline), a local change to its instance; the component and the Landing, Vision and Inside Swarm frames have the outline | outlined, as the component, on all four pages (question for Andrea) | `components/sections/Possibility.tsx` (`BuildState`) |
| Story diagrams when the reading is opened ("Continue reading", State=Open; also Inside Swarm): the frames size each story by hand (most 544 wide, some narrower) and crop what overflows | one rule: 544 wide, a taller diagram scrolls inside the well from its middle (Gasper, 21 Oct); question whether the per-story sizes matter | `components/sections/LeadStory.tsx` (`DiagramViewer`) |

## The Book of Swarm online (`/book-of-swarm/`, `/book-of-swarm/<chapter>/`)

Built 24 Oct (Gasper) from the book's HTML build (ethersphere/the-book-of-swarm, branch
html-build, "dist 2.zip": the 2024 printed edition) with `scripts/import-book.mjs`; no frame.

| Missing | Now | Fill in |
|---|---|---|
| A design for the book's pages | drawn as a blog post: the dot-field masthead, the text on paper 720 wide, a rail with the page's sections and the chapters; previous and next at the foot | `pages/book-of-swarm/`, `components/book/`, `.book-body` in `styles/globals.css` |
| Contents on phones and tablets | below 1024 a closed "On this page" above the text opens to the sections and subsections (Fable's advice, 24 Oct); the rail shows from 1024 | `components/book/BookRail.tsx` (`BookContentsInline`) |
| The rail's second level and the contents page's sections | trial: the rail opens the subsections of the section being read; the contents page lists each chapter's sections, as the printed Contents and Pro Git do | `components/book/BookRail.tsx`, `pages/book-of-swarm/index.tsx` |
| Search description supplied by the designer | ours | `pages/book-of-swarm/` |
| *Content:* whether the book will change (the maintainer of the html-build branch): a new build means re-running the import | asked | `scripts/import-book.mjs` |

## Paper Library (`/papers/`, `/papers/<paper>/`)

Built 22 Oct from the lo-fi frames (papers_wireframe 7127:4598, paper – detail 7155:6164);
there is no hi-fi frame. Papers, PDFs and descriptions from papers.ethswarm.org
(ethersphere/research-papers).

| Missing | Now | Fill in |
|---|---|---|
| Hi-fi design for both pages | drawn as the blog: the dot-field masthead over the paper surface; the detail page as a post | `pages/papers/`, `components/papers/` |
| "Search inside papers" (search results frame 7127:4752: page hits open `/papers/<paper>.pdf#page=N`) | not built | — |
| Cover graphic on the detail page ("to be designed") | left out; the facts and "Open the PDF" sit in the rail | `pages/papers/[slug].tsx` |
| *Content:* papers in the wireframe with no PDF: Future-proof Storage, Generalized Swap Swear and Swindle Games, Cold Storage & Durability (draft), Continuity Services (draft), Email (draft), Pub/Sub (draft), Proximity Order Tries, Beeson; so no "Structured data" topic yet | left out | `data/papers.ts` |
| *Content:* "In Bee since …" for Batch Utilisation and Non-local Redundancy (XXX in the frame) | left out | `data/papers.ts` |
| *Content:* the editor's note on how current a paper is: written for the whitepaper only | whitepaper only | `data/papers.ts` (`note`) |
| *Content:* abstracts: the whitepaper, Non-local Redundancy and DREAM have their own; the others show papers.ethswarm.org's description as "About this paper" | as described | `data/papers.ts` (`abstract`) |
| Where to go next: the frame's Research Hub and Media Archive cards (pages not built) | left out: Developer Hub and Grants only | `content/where-to-go-next.json` |

## Events (`/events/`)

Built 22 Oct from the lo-fi frame "events_wireframe" (4351:8419); no hi-fi frame. Community calls
from scc.swarm.bzz.link, workshops from workshops.swarm.bzz.link (posters copied into the site),
all in `content/events.json`.

| Missing | Now | Fill in |
|---|---|---|
| Hi-fi design | the hero with an artwork of its own (Andrea's render, unused elsewhere; Gasper 22 Oct), the listing on the paper surface | `components/events/Hero.tsx`, `pages/events.tsx` |
| *Content:* the frame's other events (conferences, meetups, summit, hackathons: CryptoMondays, ETHPrague, Berlin Blockchain Festival, …) have lorem ipsum and no source | only Swarm's community calls and workshops are listed | `content/events.json` |
| *Content:* the next calls have to be added to `content/events.json` as they are announced; the page moves each one to Past events by itself once it has ended | as announced | `content/events.json` |
| Grants: the Bounties row was to come back once the Events page exists | still hidden | `data/grants.ts` (`otherWays`) |

## Foundation (`/foundation/`), Jobs (`/jobs/`), Privacy policy (`/privacy/`)

Built 22 Oct from the lo-fi frame "about foundation + jobs" (6709:8261); no hi-fi frame, and
none at all for the privacy policy. Copy word for word from www.ethswarm.org/foundation, /jobs
and /privacy.

| Missing | Now | Fill in |
|---|---|---|
| Hi-fi design for the three pages | drawn like the Reading Room: the dot-field masthead (reference pages use dots, story pages their own picture) over the paper surface; the policy as a blog post | `pages/foundation.tsx`, `pages/jobs.tsx`, `pages/privacy.tsx` |
| *Legal:* the effective date still reads 10 May 2021, though the Google Web Fonts section was removed (Gasper, 22 Oct: the site self-hosts its fonts) | as on the current site | `content/privacy.md` |
| *Legal:* the policy names Matomo on "www.ethswarm.org"; previews and staging send no analytics (see CLAUDE.md) | word for word | `content/privacy.md` |

## Site search (`/search/`)

Built 24 Oct (Gasper): the nav's search field had been visual only. Pagefind indexes every
page, post and paper at build time (`scripts/search-index.mjs`), static files only; the blog's
listing pages, the events filters and the search page are left out (`Layout.tsx`). Andrea's
answers so far: search inside papers and finding old posts are "after launch" (#34, #29).

| Missing | Now | Fill in |
|---|---|---|
| Hi-fi design for search: the field's behaviour and the results page | the field sends to `/search/`; results drawn after the lo-fi Paper Library results frame (7127:4752): field, count, rows of where / title / passage with the words found | `pages/search.tsx`, `components/layout/SearchField.tsx` |
| Search inside a paper's PDF, opening at the page (7127:4752) | papers are found by their page's text, not inside the PDF | `scripts/search-index.mjs` |

## Phone and tablet (all pages)

Checked 22 Oct at 390, 768 and 1024 px. The frames define 1440 only; below 1024 the layout is ours, not drawn.

| Missing | Now | Fill in |
|---|---|---|
| Phone and tablet layouts for the heroes | below 1024 the hero stacks: heading and intro, then the artwork (78% of the width, at most 560 tall), then Landing's Last 24 hours | `styles/globals.css` (Heroes below desktop width) |
| Proof-of-life strip on a phone | its four items don't fit in 390, so the strip scrolls sideways on its own (the page does not) | `components/layout/ProofOfLifeStrip.tsx` |
| Tap targets on a phone | story numbers 01–11 (17 × 25), the Release Catalog's GitHub marks (16 × 16) and the Events "Watch on X / YouTube" links (16 tall) are smaller than the 24 px a finger needs | `components/sections/Possibility.tsx`, `components/release-catalog/*`, `components/events/EventsView.tsx` |
| Smallest text | the Landing figure labels (11 px) and the dot-field captions "FIG. 01 ref …" (8 px, decorative) | `styles/tokens.css` (`type-figure-label`) |
