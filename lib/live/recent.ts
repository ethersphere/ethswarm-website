import { LIVE_TIMEOUT_MS, type LiveState } from "./fetch";

/*
 * "Recently active" on Run a Node: the nodes that most recently proved their storage in
 * the redistribution game, with the place swarmscan gives for each. Two steps, both from
 * the public swarmscan API: the latest "revealed" events (one per node per round, newest
 * first, a round every ~12 minutes), then each node's record for its location.
 *
 * Stand-in for the frame's "Recently connected" (7802:6853): the list of newly connected
 * nodes exists only inside swarmscan.io (/i/network/nodes/latest), closed to other sites.
 * When swarmscan publishes it on api.swarmscan.io, swap the source here.
 */

const API = "https://api.swarmscan.io/v1";
/** Rows shown, as in the frame. */
export const RECENT_ROWS = 3;
/** Nodes looked up, so a node without a known place does not leave a gap. */
const LOOKUPS = 6;

export type RecentNode = { place: string; time: Date };

async function getJson(url: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

function place(node: unknown): string | null {
  const location = (node as { location?: { city?: unknown; country?: unknown } } | null)?.location;
  const country = typeof location?.country === "string" ? location.country.trim() : "";
  const city = typeof location?.city === "string" ? location.city.trim() : "";
  if (!country) return null;
  return city ? `${city}, ${country}` : country;
}

export async function fetchRecentlyActive(): Promise<LiveState<RecentNode[]>> {
  const signal = AbortSignal.timeout(LIVE_TIMEOUT_MS);
  try {
    const json = await getJson(`${API}/events/redistribution/revealed`, signal);
    const events = (json as { events?: unknown } | null)?.events;
    if (!Array.isArray(events)) return { status: "error" };

    // Newest first, one entry per node.
    const latest = new Map<string, Date>();
    for (const event of events as { blockTime?: unknown; data?: { overlay?: unknown } }[]) {
      const overlay = typeof event?.data?.overlay === "string" ? event.data.overlay.replace(/^0x/, "") : "";
      const time = typeof event?.blockTime === "string" ? new Date(event.blockTime) : null;
      if (!/^[0-9a-f]{64}$/i.test(overlay) || !time || Number.isNaN(time.getTime()) || latest.has(overlay)) continue;
      latest.set(overlay, time);
      if (latest.size === LOOKUPS) break;
    }

    const nodes = await Promise.all(
      [...latest].map(async ([overlay, time]) => {
        try {
          const where = place(await getJson(`${API}/network/nodes/${overlay}`, signal));
          return where ? { place: where, time } : null;
        } catch {
          return null;
        }
      }),
    );
    const rows = nodes.filter((node): node is RecentNode => node !== null).slice(0, RECENT_ROWS);
    return rows.length > 0 ? { status: "ok", value: rows } : { status: "error" };
  } catch {
    return { status: "error" };
  }
}
