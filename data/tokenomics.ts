/*
 * Tokenomics page content, from the Figma frame "tokenomics_wireframe" (7871:13401) and its
 * note "IMPLEMENTATION — Tokenomics" (7871:13669), #25. Destinations come from the link
 * inventory (#20). A link without a destination yet has no `href` and shows as plain text.
 */
import type { FieldNote } from "@/components/sections/FieldNotes";

const DOCS = "https://docs.ethswarm.org/docs";

export const hero = {
  label: "Swarm tokenomics",
  title: "The role of the BZZ token",
  text: "BZZ is how Swarm prices storage, rewards honest nodes, and keeps the system in balance — automatically, without any central authority. Uploaders pay in BZZ to store data. Node operators earn BZZ for storing it honestly.",
  // From the tablet breakpoint down (#53).
  textNarrow: "BZZ prices storage, rewards honest nodes, and keeps the system in balance without any central authority.",
  primary: { label: "Get BZZ", href: "/tokenomics/#get-bzz" },
  // The Access page is planned (Andrea, 14 Oct; #20).
  secondary: { label: "Try Swarm", href: "/access/" },
};

/** Fixed figures on the At a glance card (the note: "Total supply and Circulating are fixed text"). */
export const glance = {
  title: "At a glance: BZZ",
  subtitle: "The means of payment.",
  supply: { label: "Total supply", value: "63,149,437 BZZ", notes: ["Fixed — cannot increase", "ERC-20 native to Ethereum"] },
  circulating: { label: "Circulating", value: "~52.6M BZZ", notes: ["Remainder staked or locked"] },
  uses: [
    {
      title: "Pay for storage",
      text: "Uploaders buy postage stamps in BZZ to store data on the network for a defined duration.",
      figure: { label: "Storage price", unit: "BZZ/GB/month", source: "Set by price oracle" },
    },
    {
      title: "Earn from storage",
      text: "Node operators stake BZZ and earn from the redistribution game for storing data honestly.",
      figure: { label: "Redistribution pot", unit: "BZZ", source: "Current reward pool" },
    },
    {
      title: "Settle bandwidth",
      text: "Nodes settle peer-to-peer bandwidth balances in BZZ through the SWAP accounting protocol.",
      figure: { label: "Bandwidth price", unit: "BZZ/GB", source: "Set by price oracle" },
    },
  ],
};

/** A run of text with its lead-in in text/primary (Geist Medium in the frame). */
export type Lead = { lead?: string; text: string };

export const howItWorks = {
  label: "How it works",
  title: "Users pay for availability",
  left: [
    { text: "When someone stores data on Swarm, they pay in BZZ by purchasing postage stamps. That payment goes into a shared reward pool. Every ~12 minutes, the network runs a round: one neighborhood is selected, nodes submit cryptographic proofs of the data they're storing, and one honest node wins a share of the pool — chosen at random, weighted by stake density. You can't fake the proof. That means you can't win without actually storing the data — which is precisely the point." },
    { lead: "Stamp prices aren't set by anyone.", text: " The price oracle reads network utilization on-chain and adjusts automatically — cheaper when the network has spare capacity, higher when it's near full. The whole system runs on smart contracts. There's no company deciding what storage should cost." },
  ] as Lead[],
  right: [
    { lead: "Storage on Swarm is rented continuously.", text: " Postage stamps have a time-to-live set by the uploader. When a batch runs out, the data it covers can no longer be proven in the redistribution game — nodes have no incentive to keep it, and it eventually gets garbage collected if the stamp is not topped up again." },
    { lead: "Uploaders who want their data to persist need to top up their stamp batches before expiry.", text: " This is what makes BZZ demand durable: it's tied to the volume of data the network is actively storing, not just to new upload activity. Every gigabyte that stays on Swarm requires ongoing BZZ spending." },
    { lead: "Continuous top-up is automated by subscription services, which guarantee to keep your data alive for extra cost.", text: "" },
  ] as Lead[],
  loop: {
    // "flow", not "loop": value comes in from stamp purchases and leaves as payment to the node that proved
    // storage, two ends, not a circle (Andrea, #74). Renamed at every width.
    title: "The Swarm value flow",
    // The diagram is a generated image; its labels are part of the picture (the note).
    alt: "The Swarm value flow in four steps. 01, uploader buys stamps: prepaid, and it runs down; finite batches and new purchases and top-ups flow into 02, the payments pool, BZZ from every batch, held by the redistribution contract. 03, nodes prove storage: one neighborhood, every ~12 minutes, is selected and each node proves what it holds in the round. 04, winner is paid BZZ: random, weighted by stake density; one node is paid.",
    // At 390 a portrait drawing of its own (8079:9628, #49), not the landscape one scaled: the
    // drawing without its words (public/images/tokenomics/value-loop-390.webp, 342 × 960) and
    // its eighteen labels set over it as text, at the frame's baselines.
    narrow: [
      ["UPLOADER BUYS STAMPS", 21.0, 39.5, "step", "primary"],
      ["PREPAID, AND IT RUNS DOWN", 21.0, 58.2, "note", "strong"],
      ["PREPAID /", 38.6, 86.3, "note", "strong"],
      ["FINITE DURATION", 38.6, 100.3, "note", "strong"],
      ["NEW PURCHASES", 228.8, 86.3, "note", "primary"],
      ["AND TOP-UPS", 239.8, 100.3, "note", "primary"],
      ["PAYMENTS POOL", 21.0, 237.7, "step", "primary"],
      ["BZZ FROM EVERY BATCH", 21.0, 256.4, "note", "strong"],
      ["REDISTRIBUTION CONTRACT", 104.8, 363.4, "note", "secondary"],
      ["NODES PROVE STORAGE", 21.0, 402.6, "step", "primary"],
      ["ONE NEIGHBORHOOD, EVERY ≈12 MIN", 21.0, 421.2, "note", "strong"],
      ["SELECTED NEIGHBORHOOD", 110.3, 537.0, "note", "secondary"],
      ["THE ROUND", 145.2, 727.3, "note", "secondary"],
      ["EACH NODE PROVES WHAT IT HOLDS", 84.4, 748.3, "note", "strong"],
      ["WINNER IS PAID BZZ", 21.0, 787.5, "step", "primary"],
      ["RANDOM, WEIGHTED BY STAKE DENSITY", 21.0, 806.2, "note", "strong"],
      ["BZZ", 181.5, 846.6, "note", "green"],
      ["ONE NODE IS PAID", 124.8, 936.0, "note", "primary"],
    ] as [string, number, number, "step" | "note", "primary" | "secondary" | "strong" | "green"][],
    close: { lead: "Storage is rented, not bought.", text: " Stamp batches have a time-to-live. Uploaders top up to keep data alive — or let it expire. As long as data persists on Swarm, BZZ flows into the reward pool." } as Lead,
  },
};

export type Contract = { name: string; text: string; href?: string };

const GNOSISSCAN = "https://gnosisscan.io/address/";

export const incentives = {
  label: "Incentive mechanics",
  title: "Two reward systems",
  systems: [
    {
      label: "Storage incentives",
      title: "Redistribution game — how storage rewards are distributed",
      text: [
        "Uploaders pay for storage by purchasing postage stamp batches in BZZ. That payment accumulates in a reward pool. Every ~12 minutes, the redistribution game runs: one neighborhood is selected, nodes submit cryptographic proofs of the data they're storing, and one honest node wins the reward pool — selected at random, weighted by stake density.",
        "Stamp prices are adjusted automatically by the price oracle — rising when demand is high, falling when the network has spare capacity.",
      ],
      contractsLabel: "Smart contracts",
      // Each contract's page on Gnosisscan, at the mainnet address Bee itself uses
      // (go-storage-incentives-abi v0.9.4, abi_mainnet.go); checked live on Gnosis 20 Oct.
      contracts: [
        { name: "Postage stamp", text: "Handles postage stamp purchases.", href: `${GNOSISSCAN}0x45a1502382541Cd610CC9068e88727426b696293` },
        { name: "Redistribution game", text: "Manages rounds, proofs, and payouts.", href: `${GNOSISSCAN}0x5069cdfB3D9E56d23B1cAeE83CE6109A7E4fd62d` },
        { name: "Price oracle", text: "Adjusts postage prices by supply signal.", href: `${GNOSISSCAN}0x47EeF336e7fE5bED98499A4696bce8f28c1B0a8b` },
      ] as Contract[],
    },
    {
      label: "Bandwidth incentives",
      title: "SWAP — peer-to-peer accounting",
      text: [
        "Every time a node relays data for a peer, it earns credit through the Swarm Accounting Protocol (SWAP). Peers track the relative flow of data between each other — if you consistently carry more than you consume, the balance tips in your favor.",
        "When the debt crosses a threshold, the peer settles it by issuing a BZZ cheque drawn on their chequebook — a smart contract that holds collateral and enforces payment. Cheques are cashed periodically, settling outstanding bandwidth balances on-chain.",
      ],
      contractsLabel: "Smart contract",
      // Every node deploys its own chequebook; this is the factory they come from (Bee
      // pkg/config/chain.go, CurrentFactoryAddress on mainnet).
      contracts: [{ name: "Chequebook", text: "Holds collateral, settles bandwidth cheques.", href: `${GNOSISSCAN}0xc2d5a532cf69aa9a1378737d8ccdef884b6e7420` }] as Contract[],
    },
  ],
};

export const supply = {
  label: "Supply mechanics",
  title: "Fixed supply, usage-driven demand",
  text: [
    "Most token networks create ongoing sell pressure by minting new tokens as block rewards — supply grows regardless of whether usage does. BZZ doesn't work that way. The supply is fixed. There's no inflation schedule, no protocol emissions, no team reserve unlocking. The only thing that creates demand for BZZ is people actually using Swarm to store data.",
    "That makes the economics unusually direct: BZZ demand tracks storage demand. If the network grows, more BZZ is needed to purchase stamps and stake nodes. If it doesn't, it doesn't. There's no emission-based floor — just usage.",
    "BZZ originates on Ethereum — not bridged or wrapped. It carries no bridge risk and sits inside the deepest DeFi liquidity pool in crypto. The supply was locked permanently in May 2024 when the bonding curve — a smart contract that had maintained BZZ liquidity and price discovery by adjusting supply against demand — was shut down by community vote. 87% voted in favor. The mechanism was deactivated, minting became impossible, and the supply was fixed at 63,149,437 BZZ.",
  ],
  research: {
    label: "Ongoing research",
    title: "The economics are actively evolving",
    text: [
      "Swarm's incentive system is running on mainnet and has been since 2023. It's also being redesigned. The current redistribution game is a pure stake-weighted lottery — which means small operators face high reward variance and can't easily project returns. Ongoing protocol work is aimed at making earnings more predictable without removing the stake-weighted selection that keeps the game Sybil-resistant.",
      "An independent econometric research programme tracks BZZ market dynamics, storage price calibration, and node operator incentive sufficiency — publishing monthly reports publicly.",
    ],
    next: {
      label: "Next on the roadmap",
      // Being checked against whether withdrawable stake has already shipped (#25).
      text: "Withdrawable stake — the first milestone of the incentive redesign — allows node operators to recover excess stake when BZZ price rises above the minimum collateral threshold. Design complete; implementation underway.",
    },
  },
  ledger: [
    { label: "Supply", lead: "Fixed cap.", text: " No further BZZ can be issued. Supply is governed by the community." },
    { label: "Demand", lead: "Continuous top-ups.", text: " Stamps expire. Uploaders top up their batches to keep data alive. Demand scales with the volume of data on the network, not just new uploads." },
    { label: "Stake", lead: "Collateral locked.", text: " Node operators lock BZZ as stake, removing it from circulating supply. Higher participation = more tokens locked." },
  ],
};

export const inPractice = {
  label: "BZZ in practice",
  title: "What can you do with BZZ?",
  routes: [
    {
      label: "Store data",
      title: "Buy postage stamps",
      text: "Purchase a postage stamp batch to pay for storage on the network for a defined duration. Swarm Desktop or Nook is the easiest way to get started — install it, fund your wallet, and you're storing on Swarm in minutes. Or build directly against the Bee API.",
      link: { label: "Install Swarm Desktop", href: `${DOCS}/desktop/install`, kind: "external" as const },
    },
    {
      label: "Run a node",
      title: "Stake and earn",
      text: "Stake a minimum of 10 BZZ, keep your node online and synced, and you're eligible for redistribution rewards. The full setup guide — including honest economics — is on the Run a Node page.",
      link: { label: "Read the setup guide", href: "/run-a-node/#reference-setup", kind: "internal" as const },
    },
  ],
};

/*
 * BZZ's two addresses, checked on-chain (19 Oct): BZZ on Ethereum, and xBZZ, the bridged BZZ
 * on Gnosis that nodes use. The current site's swap widget passes the Gnosis address on
 * Ethereum, where there is no contract; the swap panel here uses the Ethereum one.
 */
export const BZZ_ON_ETHEREUM = "0x19062190B1925b5b6689D7073fDfC8c2976EF8Cb";
export const XBZZ_ON_GNOSIS = "0xdBF3Ea6F5beE45c02255B2c26a16F300502F68da";

export type Exchange = { name: string; href: string; logo: string };

export const getBzz = {
  id: "get-bzz",
  label: "Get BZZ",
  title: "How to get BZZ",
  text: "BZZ is available on both centralized and decentralized exchanges. Current listings are maintained on CoinGecko and CoinMarketCap under their markets tab — these are the most reliable source for up-to-date exchange availability.",
  caution:
    "BZZ is a utility token — it exists to pay for and reward storage on Swarm, not as an investment or speculative instrument. Use of any exchange platform involves risk. See the Field Notes below for more on the risks specific to holding and using BZZ.",
  exchanges: [
    {
      label: "Decentralized exchanges",
      title: "DEXs",
      text: "Trade directly from your wallet — no account required. Make sure you're connected to the correct network in your browser extension wallet before trading. DEX listings and liquidity change over time; check CoinGecko or CoinMarketCap for current options.",
      // The three on the current Get BZZ page, with its labels and destinations.
      items: [
        { name: "Uniswap (ETH)", href: `https://app.uniswap.org/#/swap?chain=ethereum&inputCurrency=ETH&outputCurrency=${BZZ_ON_ETHEREUM}`, logo: "uniswap" },
        { name: "CoW Swap (xDAI)", href: "https://swap.cow.fi/#/1/swap/WETH/BZZ", logo: "cowswap" },
        { name: "Jumper (any)", href: `https://jumper.exchange/exchange?fromChain=1&fromToken=0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48&toChain=100&toToken=${XBZZ_ON_GNOSIS}`, logo: "jumper" },
      ] as Exchange[],
    },
    {
      label: "Centralized exchanges",
      title: "CEXs",
      text: "Available on a number of centralized exchanges. An updated list can be found on CoinGecko and CoinMarketCap under their markets tab. If you're acquiring BZZ to use on Swarm, check which network version is supported before transacting.",
      // As on the current Get BZZ page: the market lists that track which exchanges carry BZZ.
      items: [
        { name: "CoinMarketCap", href: "https://coinmarketcap.com/currencies/ethereum-swarm/markets/", logo: "coinmarketcap" },
        { name: "CoinGecko", href: "https://www.coingecko.com/en/coins/swarm#markets", logo: "coingecko" },
        { name: "Messari", href: "https://messari.io/project/swarm", logo: "messari" },
      ] as Exchange[],
    },
  ],
};

/* Three questions, closed at first; only the second has a reference link (the note). */
export const fieldNotes: FieldNote[] = [
  {
    question: "What determines the storage price?",
    answer: [
      "The price oracle smart contract reads network utilization on-chain and adjusts postage stamp prices automatically — up when the network is near capacity, down when it has room. No human sets the price. The mechanism is under active research and may evolve.",
    ],
    references: [],
  },
  {
    question: "What happens when postage stamps expire?",
    answer: [
      "A stamp batch has a time-to-live that depletes continuously, as if storage rent were being deducted at regular intervals. When the balance runs out, the chunks it covered can no longer be used as proof in the redistribution game. Nodes have no incentive to keep them — they get garbage collected.",
      "Uploaders who want their data to persist need to top up their batch before it expires. This is what makes BZZ demand durable: it tracks the volume of data the network is actively storing, not just new upload activity.",
    ],
    references: [{ label: "Postage stamps docs", href: `${DOCS}/concepts/incentives/postage-stamps/`, kind: "external" }],
  },
  {
    question: "What are the risks of holding or using BZZ?",
    answer: [
      "BZZ is a utility token — it exists to pay for storage and reward node operators, not as a financial instrument. It should not be purchased for financial gain or speculation.",
      "Earnings from running a node are denominated in BZZ, not fiat — a good month in BZZ terms can still be a bad month in real terms if the price drops. The incentive system is under active development; protocol parameters may change.",
    ],
    references: [],
  },
];
