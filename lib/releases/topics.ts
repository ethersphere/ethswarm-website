/*
 * Keyword topics for the "What's changed since your version?" summary.
 * Carried over unchanged from the original catalog (swarm-release-catalog).
 */
import type { Release } from "./types";

const TOPIC_CATEGORIES: Record<string, RegExp[]> = {
  "Storage & chunks": [/chunks?/i, /postage\s*stamp/i, /stamps?/i, /batch(es)?/i, /\bDISC\b/, /erasure\s*cod/i, /reserve/i, /pin(ning|ned)?/i, /content-address/i, /single-owner\s*chunk/i, /\bSOC\b/, /manifest/i, /sharky/i, /localstore/i, /redundan/i, /\bfeed/i, /wrap(ping|ped)?/i, /storage/i],
  "Network & connectivity": [/kademlia/i, /overlay/i, /underlay/i, /neighbo[u]?rhood/i, /\bdepth\b/i, /proximity\s*order/i, /handshake/i, /libp2p/i, /peer/i, /topology/i, /\bhive\b/i, /pushsync/i, /pullsync/i, /\bp2p\b/i, /connectivity/i, /AutoTLS/i, /WebSocket/i, /reachab/i],
  "Payments & tokens": [/\bBZZ\b/, /xBZZ/i, /cheque/i, /\bswap\b/i, /\bDAI\b/, /xDAI/i, /\bPLUR\b/, /wallet/i, /RPC\s*endpoint/i, /gnosis/i],
  "Incentives & staking": [/incentiv/i, /stak(e|ing)/i, /redistribution/i, /price\s*oracle/i, /bandwidth\s*incentiv/i, /reward/i, /schelling/i],
  "Access control": [/\bACT\b/, /access\s*control/i, /encrypt/i, /grantee/i, /publisher/i, /session\s*key/i],
  Messaging: [/\bPSS\b/, /\bGSOC\b/, /postal\s*service/i, /messag/i],
};

export const TOPIC_ORDER = [...Object.keys(TOPIC_CATEGORIES), "SDK/tooling"];

export function classifyTopics(release: Release): string[] {
  const text = `${release.version} ${release.bullets.join(" ")}`;
  const hits = Object.entries(TOPIC_CATEGORIES)
    .filter(([, patterns]) => patterns.some((pattern) => pattern.test(text)))
    .map(([topic]) => topic);
  return hits.length ? hits : ["SDK/tooling"];
}
