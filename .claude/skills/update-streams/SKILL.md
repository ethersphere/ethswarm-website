---
name: update-streams
description: Update the streams on the Events page (/events/, Streams filter) from streamoverswarm.eth.limo — fetch its stream list from Swarm, show what's new, commit. Use when asked to update, refresh or pull the streams, or after a new stream on streamoverswarm.
---

# Update the streams

streamoverswarm.eth.limo keeps its list of streams in a Swarm feed. The Events page uses a
copy of it, made by hand with this skill:

- `content/streams.json` — the streams (title, description, start time, state, watch link)
- `public/images/events/streams/*.webp` — their posters

`lib/events.ts` reads the copy at build time: a stream that is one of our community calls
(same date) only gives that call its own "Watch on Swarm" link; every other stream becomes a
"Stream" card. The page then puts each one under Next, Upcoming or Past events by itself.

## Steps

1. **Branch.** Work on a `feat/<topic>` branch (e.g. `feat/streams-<date>`); never on
   `staging` or `main`.

2. **Fetch.**

   ```bash
   npm run streams
   ```

   It reads the feed through `api.gateway.ethswarm.org`, converts new posters to WebP with
   sharp (already in the project; AVIF, PNG and JPG all work) and deletes the posters of
   streams that are gone. It prints:

   - **New** / **Changed** / **Gone** — date, state (`scheduled` or `vod`), title
   - **No changes.** — nothing to do: stop here and say so
   - **Left out** — streams with no date or no poster (setup demos); they can't be shown

   If the gateway doesn't answer, it says so and changes nothing. Try again later; don't
   edit `content/streams.json` by hand.

3. **Show Gasper what's new** — the New / Changed / Gone lines — before committing. Point out:
   - a stream that looks like a test (odd title, a few minutes long);
   - a poster that isn't really one (a timetable, a screenshot): open it in
     `public/images/events/streams/`;
   - a new community call: it should match one in `content/events.json` by date. If the
     call isn't there yet, add it first with the `add-event` skill.

   Nothing in the feed is edited or filtered here: what streamoverswarm lists is what shows.
   If a stream must not appear, ask Gasper; don't decide alone.

4. **Check.**

   ```bash
   npm run check
   npm run build
   ```

   Then open http://localhost:3000/events/streams/ (restart the dev server if it shows
   the old list) and check the new cards: poster, date, time, "Watch on Swarm" opens the
   stream.

5. **Commit** on the branch, e.g. `Events: streams updated from streamoverswarm (2 new:
   <titles>)`. No Co-Authored-By trailer. Ask before merging to staging or pushing.

## Notes

- The watch links use the stream site's hash form, `streamoverswarm.eth.limo/#/watch/…`;
  the plain path doesn't open the stream.
- Feed: owner `fad39428dfd0af6c45d8c1eb01145d7483446b3d`, topic `swarm-stream-devcon` (from the
  stream site's `config.json`, `catalog`; since Devcon 8). If the page shows fewer streams than
  streamoverswarm does, the site has probably moved to a new feed again: read its
  `config.json` and update the two constants at the top of `scripts/fetch-streams.mjs`
  (the topic constant is keccak256 of the topic name).
- Streams from before Devcon 8 have no start time in the new feed; the script keeps the one
  already in `content/streams.json`, matched by title. Don't delete those entries by hand.
- The page never reads the feed itself: a new stream shows after this update and a deploy.
