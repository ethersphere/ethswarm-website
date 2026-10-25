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

export type RewardStats = { lastAmount: number; lastTime: Date; total: number };

/**
 * Storage rewards — swarmscan redistribution stats: the latest reward paid to one node
 * (amount and time) and the total paid since launch, both in BZZ.
 */
export const rewardStats: LiveSource<RewardStats> = {
  url: "https://api.swarmscan.io/v1/redistribution/stats",
  parse: (json) => {
    const data = json as { latestReward?: { amount?: unknown; time?: unknown }; totalRewardsAmount?: unknown } | null;
    const amount = data?.latestReward?.amount;
    const time = typeof data?.latestReward?.time === "string" ? new Date(data.latestReward.time) : null;
    const total = data?.totalRewardsAmount;
    if (!isPositiveNumber(amount) || !isPositiveNumber(total) || !time || Number.isNaN(time.getTime())) return null;
    return { lastAmount: amount, lastTime: time, total };
  },
};

/** Storage price — swarmscan postage stamp stats: BZZ to store 1 GB for one month. */
export const storagePrice: LiveSource<number> = {
  url: "https://api.swarmscan.io/v1/postage-stamps/stats",
  parse: (json) => {
    const price = (json as { pricePerGBPerMonth?: unknown } | null)?.pricePerGBPerMonth;
    return isPositiveNumber(price) ? price : null;
  },
};
