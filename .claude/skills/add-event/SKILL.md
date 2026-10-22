---
name: add-event
description: Add a new Swarm Community Call (or workshop) to the Events page (/events/), fill in its agenda, or swap in its poster. Use when asked to add the next call, an upcoming event, a call's agenda or links.
---

# Add a call to the Events page

Every event lives in `content/events.json`; `lib/events.ts` checks it at build time (a bad
entry fails the build). The page sorts the events by itself: the next event that hasn't
ended is featured with the countdown, later ones sit under Upcoming, and once an event has
ended it moves to Past events (`lib/event-times.ts`, checked in the browser every minute).
So adding a call is the only job; nothing has to be moved after it.

Work on a `feat/<topic>` branch (e.g. `feat/scc-december-2026`), committed locally.
**Merge to staging and push only when Gasper says so.**

Three jobs, tell which one is wanted:

- **A. Add the next call** — right after a call, when the next date is known.
- **B. Fill in the agenda** — about a week before the call.
- **C. Add a workshop** — same file, a few different fields.

## Ask first (only what isn't already given)

1. **Date** — usually the last Thursday of the month, 17:00 Central European time
   (holidays move it; ask, don't work it out). The dates below are only an example.
2. **Poster** — the call's image (PNG/JPG, as made for scc). Required: the build fails
   without one. Don't reuse an older poster; if it isn't ready, say so and wait.
3. **X broadcast link** and **YouTube live link**. Leave out a link that isn't known yet
   (never `#` or a guess); add it later.
4. **Agenda** (job B) — the four lines, or "TBD" for now.

Never invent agenda text or links. Use what Gasper (or the scc site,
https://scc.swarm.bzz.link/, and the `swarm-community-calls-ethersphere` repo) gives.

## A. Add the next call

### 1. Poster

Convert to WebP, 1280px wide, quality 90, named `scc<MMYY>.webp`:

```bash
cwebp -q 90 -resize 1280 0 <poster.png> -o public/images/events/scc1226.webp
```

### 2. The entry

Add it to `content/events.json` (the file is newest first; put it at the top). Copy the
latest call's entry and change:

```json
{
  "kind": "Community call",
  "host": "Swarm-hosted",
  "date": "2026-12-17",
  "time": "17:00 CET",
  "place": "Online",
  "title": "Swarm Community Call — December 2026",
  "intro": "This month’s agenda:",
  "items": [
    "<strong>Core Development Updates</strong> — TBD",
    "<strong>In Focus:</strong> TBD",
    "<strong>Community Talk:</strong> TBD",
    "<strong>Community AMA & Open Space</strong> — TBD"
  ],
  "image": "/images/events/scc1226.webp",
  "links": [
    { "label": "Watch on Swarm", "href": "https://streamoverswarm.eth.limo/" },
    { "label": "Watch on X", "href": "https://x.com/i/broadcasts/<id>" },
    { "label": "Watch on YouTube", "href": "https://youtube.com/live/<id>" }
  ],
  "calendar": {
    "start": "20261217T160000Z",
    "end": "20261217T170000Z",
    "title": "Swarm Community Call — December 2026",
    "description": "Monthly community call for development updates, ecosystem news, and live Q&A.\n\nStreaming live on Swarm, X and YouTube:\n▸ Swarm: https://streamoverswarm.eth.limo/\n▸ X: https://x.com/i/broadcasts/<id>\n▸ YouTube: https://youtube.com/live/<id>\n\nAsk a question: https://airtable.com/appNS3aNAw7rihPeg/shrBRyrMkXFsJvLS3",
    "location": "https://streamoverswarm.eth.limo/"
  }
}
```

Rules:

- **Title** always "Swarm Community Call — <Month> <Year>" (em dash), the same in
  `title` and `calendar.title`.
- **`calendar` is required for an upcoming call**: it drives Add to Calendar, the
  countdown and when the call moves to Past events. Times are UTC, one hour long:
  - winter time (last Sunday of October → last Sunday of March): 17:00 CET = `T160000Z`
  - summer time (last Sunday of March → last Sunday of October): 17:00 CEST = `T150000Z`

  `time` stays "17:00 CET" all year, as on the scc site.
- The links in `calendar.description` must match the `links` list; when a link is added
  later, update both.
- All links `https://`. No internal links in this file.
- Keep the November call's form if in doubt: `content/events.json`, `"date": "2026-11-26"`.

### 3. After the call

Nothing to move: the page puts the call under Past events once it has ended. Optional,
only if Gasper asks:

- swap "TBD" agenda lines for what was actually covered;
- drop the `intro` line ("This month’s agenda:") — past calls don't have it;
- the `calendar` block can stay (it's not shown once the call is past).

## B. Fill in the agenda

Replace the four `items` of that call. Keep the bold lead words:

```json
"<strong>Core Development Updates</strong> — Bee development with Elad",
"<strong>In Focus:</strong> SwarmID + ETHRome with Kelly",
"<strong>Community Talk:</strong> AI roadmap with Andras and Andrei",
"<strong>Community AMA & Open Space</strong> — Bring your questions to the comments box and/or Discord stage-chat"
```

## C. Add a workshop

Same as A, with `"kind": "Workshop"`, the workshop `title` and `subtitle`, its `level`
(e.g. "Beginner – Intermediate"), `time` as given (e.g. "14:00 CET"), topics as `items`,
and links such as "Workshop Guide", "Discord Support", later "Watch Recording". Poster as
`public/images/events/workshop<N>.webp`. Give it a `calendar` block too, so it is featured
and leaves on time.

## Check

```bash
npm run check
npm run build
```

Then open http://localhost:3000/events/ (restart the dev server if styles look stale):

- the new call is under **Next** (or **Upcoming** if an earlier one is still to come),
  with the countdown and its poster;
- **Add to Calendar** opens with the right date and time (try Google);
- links open the right broadcast.

Commit on the feature branch, e.g. `Events: Swarm Community Call — December 2026 added
(date, poster, links, calendar)`. No Co-Authored-By trailer. Ask before merging to staging.
