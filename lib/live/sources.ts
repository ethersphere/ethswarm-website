import type { LiveSource } from "./fetch";

function isPositiveNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

/** Nodes online — swarmscan network stats, `count`. */
export const nodesOnline: LiveSource<number> = {
  url: "https://api.swarmscan.io/v1/network/stats",
  parse: (json) => {
    const count = (json as { count?: unknown } | null)?.count;
    return isPositiveNumber(count) ? count : null;
  },
};

/** BZZ price in USD — CoinGecko simple price, no key needed. */
export const bzzPriceUsd: LiveSource<number> = {
  url: "https://api.coingecko.com/api/v3/simple/price?ids=swarm-bzz&vs_currencies=usd",
  parse: (json) => {
    const usd = (json as { "swarm-bzz"?: { usd?: unknown } } | null)?.["swarm-bzz"]?.usd;
    return isPositiveNumber(usd) ? usd : null;
  },
};
