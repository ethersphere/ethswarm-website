/*
 * Developer Hub content, from the Figma frame "developer hub — dark pass" (7802:7023, #23),
 * the "IMPLEMENTATION — Developer Hub" notes beside it and the "Build with / section"
 * component (7819:17285), one variant per category. Destinations from Andrea's link
 * inventory (#20), matched to each item by its repository or site, not by row order: the
 * inventory is older than the frame. A link without a destination yet has no `href` and
 * shows as plain text; text the frame leaves as XXX or ?? is left out (docs/missing-content.md).
 */
import type { Resource } from "@/components/sections/ResourceRow";

export const hero = {
  label: "Developer Hub",
  title: "Welcome, Builder",
  text: "Swarm gives you encrypted access control with no server in the loop, mutable state at a fixed address, real-time messaging built into the network itself, and a way to put your app in front of users who never have to touch a token. None of this is aspirational — it's shipped, documented, and running today.",
  // The frame's shorter summary at 390 (8079:8788, #49).
  textNarrow: "Encrypted access control, mutable state and real-time messaging, with no server in the loop. Shipped and running today.",
  // The inventory gives the docs start page; the note says it leaves the site.
  docs: { label: "Start with the docs", href: "https://docs.ethswarm.org/docs/develop/introduction" },
  // Live projects, as the inventory says (Andrea, #31: the note pointing at Build with was stale).
  live: { label: "See what's live", href: "/collaborations/" },
};

export const why = {
  label: "Why build here",
  title: "What makes Swarm unique",
  text: "Decentralized storage usually means picking a tradeoff: public-by-default content addressing that can't handle private data, or static files that can't represent anything that changes. Swarm was designed by people who treated those as solvable engineering problems, not permanent limitations.",
  features: [
    {
      label: "Access control",
      title: "Privacy without a gatekeeper",
      text: "Swarm nodes are incentivized to serve any chunk to anyone who asks — which means no node can act as a trusted access gate. So privacy comes from encryption itself: the Access Control Trie lets a publisher grant specific people access to specific content, and each grantee can decrypt only what they've been given. Revoked grantees keep access to versions they already had — revoking only blocks what comes next.",
      link: { label: "Access control docs", href: "https://docs.ethswarm.org/docs/develop/act" },
    },
    {
      label: "Feeds",
      title: "A fixed address for things that change",
      text: 'Content-addressed storage means any change to a file produces a completely new address — fine for an archive, useless for a profile, a thread, or anything with a "current version." Feeds solve this with a stable address that always resolves to the latest signed update, with no blockchain transaction required to publish a new one.',
      link: { label: "Feeds docs", href: "https://docs.ethswarm.org/docs/develop/tools-and-features/feeds" },
    },
    {
      label: "GSOC",
      title: "Real-time, many-to-one messaging, built in",
      text: "Real-time features usually mean bolting a separate server onto your decentralized storage — exactly the centralization point you were trying to avoid. GSOC lets a node listen for updates from many senders on a shared address, enabling chat, live status, and social features as a native capability of the network you're already storing data on. It's unencrypted by default, so it's built for public streams, not private data.",
      link: { label: "GSOC docs", href: "https://docs.ethswarm.org/docs/develop/tools-and-features/gsoc" },
    },
    {
      label: "PSS",
      title: "Messaging where the message itself is invisible",
      text: "Where GSOC is for public broadcast, PSS is for the opposite: direct, encrypted node-to-node messages disguised as ordinary chunk traffic. An observer watching network traffic can't even tell that a message was sent — not just what it said. It's the encrypted complement to GSOC's open channel.",
      link: { label: "PSS docs", href: "https://docs.ethswarm.org/docs/develop/tools-and-features/pss" },
    },
  ],
  note: {
    label: "Test without risk",
    text: "Dev mode runs a single Bee instance with mocked back-ends and volatile, in-memory storage — buy postage, upload files, nothing persists or costs anything. Bee Factory spins up a whole simulated network — a Docker cluster of Bee nodes plus a test blockchain — for testing how a real multi-node setup behaves. FDP Play does the same for an FDP-specific environment, with a local test chain and a FairOS instance included.",
  },
};

export const possibility = {
  label: "Possibility spaces — development",
  title: "What can you build on Swarm today?",
  text: "Each story here reads three ways: imagine it, understand it, build it. This page leads with building it: the tools, and how they fit together.",
};

/**
 * One project in the catalog. `open` and `code` are the two "Catalog link"s: a URL, or
 * absent when no destination is known yet (shown as plain text). `noCode` drops the Code
 * link where the inventory says not to build it. `status` is the maturity label; `group` the
 * Tools sub-heading. `span` sets a Clients card's width (the grid has 1, 2 and 4 of 4 columns).
 */
export type CatalogItem = {
  name: string;
  text?: string;
  status?: string;
  group?: string;
  open?: string;
  code?: string;
  noCode?: boolean;
  span?: 1 | 2 | 4;
};

/** A category's filter row: the caption, the chips, and what each chip matches on. */
export type CatalogFilter = { caption: string; chips: string[]; by: "status" | "group" };

export type CatalogCategory = {
  id: string;
  tab: string;
  title: string;
  text: string;
  layout: "cards" | "rows" | "grid";
  filter?: CatalogFilter;
  items: CatalogItem[];
};

const gh = (repo: string) => `https://github.com/${repo}`;

export const buildWith = {
  id: "build-with",
  label: "Build with",
  title: "Everything you can use right now",
  text: "Apps already running, libraries that handle the parts you don't want to build yourself, tools for watching the network, the APIs that connect to a node, and the clients that run it. Status is honest throughout — beta means beta, in progress means exactly that.",
  categories: [
    {
      id: "dapps",
      tab: "dApps",
      title: "dApps",
      text: "Running apps and concept mockups",
      layout: "cards",
      filter: { caption: "Maturity status:", chips: ["Shipped", "Beta", "Alpha"], by: "status" },
      items: [
        {
          name: "Swarm Desktop",
          status: "Shipped",
          text: "A Swarm node wrapped in a desktop app. Upload files, share them, and browse content published on the network, with a wallet and a node running quietly underneath. Built by the Swarm Foundation.",
          // No Open in the inventory; the Desktop docs, as on Access (Gasper, 21 Oct).
          open: "https://docs.ethswarm.org/docs/desktop/introduction",
          code: gh("ethersphere/swarm-desktop"),
        },
        {
          name: "Beeport",
          status: "Beta",
          text: "Web2 rails for Swarm — upload and share files and websites without running a node. Pay for storage from a chain you already hold funds on; the swap to xBZZ happens under the hood.",
          // No Open in the inventory; the app itself, as on Access.
          open: "https://beeport.ethswarm.org/",
          code: gh("ethersphere/beeport"),
        },
        {
          name: "Devcon.buzz",
          status: "Shipped",
          text: "A conference companion app built on Swarm — chat, comments and shared spaces, with attendee content stored on the network instead of a platform database. Deployed at Devcon SEA and Budapest Blockchain Week 2025. Built by Solar Punk.",
          // devcon.buzz only redirects to the app now; straight to it (Andrea, #31).
          open: "https://dapp.bbw2025.buzz/",
          code: gh("Solar-Punk-Ltd/DevconAgora"),
        },
        {
          name: "EtherJot",
          status: "Shipped",
          // A web app, not a CLI importer; its repo is Cafe137/etherjot (Aron, 25 Oct).
          text: "A web app for publishing a blog straight onto Swarm, without leaving the browser.",
          open: "https://etherjot.eth.limo/",
          code: gh("Cafe137/etherjot"),
        },
        {
          name: "bChan",
          status: "Alpha",
          text: "A fully decentralized, anonymous forum built by the Foundation team — a proof of concept for public discourse with no moderator that can be pressured into taking it down.",
          code: gh("Cafe137/bchan-public"),
        },
        {
          name: "OpenStreetMap on Swarm",
          status: "Shipped",
          text: "A decentralized mirror of OpenStreetMap, built into Swarm Desktop. Maintained in memory of ldeffenb, the community member who built and looked after it.",
          open: "https://osm.swarm.bzz.link/",
        },
        {
          // The frame's maturity reads "??": not settled, so no label, and it shows under All only.
          name: "Swarmy",
          text: "A service for people who'd rather not run their own node — buy storage and interact with Swarm without setting up infrastructure first.",
          open: "https://swarmy.cloud/",
        },
        {
          name: "Multimedia streaming & chat",
          status: "Beta",
          text: "Solar Punk's decentralized streaming and chat tooling, the same primitives behind DevCon.buzz, extended toward general-purpose multimedia apps.",
          code: gh("Solar-Punk-Ltd/msrs-client"),
        },
        {
          // Not in the frame: added by Gasper (24 Oct, #62). The text is Nook's own (its site's description);
          // Beta as on Access and on the site.
          name: "Nook",
          status: "Beta",
          text: "Store files, share them privately, message people and publish websites. No servers in between. Free and open source, in beta.",
          open: "https://nook-drive.eth.limo/",
          code: gh("GasperX93/nook"),
        },
        {
          name: "Apps on Swarm",
          status: "Shipped",
          text: "A curated list of popular open-source web apps published directly on Swarm. A proof of concept for what happens when the centralized host is replaced.",
          open: gh("ethersphere/awesome-swarm"),
          code: gh("ethersphere/awesome-swarm"),
        },
      ],
    },
    {
      id: "tools",
      tab: "Tools",
      title: "Tools",
      text: "Monitoring, contracts, DevOps, and migration",
      layout: "rows",
      filter: { caption: "Choose category", chips: ["Monitoring", "Contracts", "DevOps", "Migration"], by: "group" },
      items: [
        {
          name: "SwarmScan",
          group: "Monitoring",
          text: "Network-wide insight into nodes, storage, and activity — the place to look when you want to see Swarm's current state rather than read about it.",
          open: "https://swarmscan.io/",
          // The inventory: Code hidden, "do not build" (the only public repo is from 2021).
          noCode: true,
        },
        {
          name: "Swarm Dashboard",
          group: "Monitoring",
          text: "A web interface for your Bee node — check health, manage postage batches, upload and download files, and troubleshoot connectivity without hand-writing API calls. Built by Swarm Foundation.",
          open: "https://dashboard.ethswarm.org/",
          code: gh("ethersphere/bee-dashboard"),
        },
        {
          name: "Shiny App",
          group: "Monitoring",
          text: "A community-built interface for exploring Swarm's incentive and network data interactively.",
        },
        {
          name: "StorageBeat",
          group: "Monitoring",
          text: "Storage-focused monitoring for node operators tracking reserve health and capacity over time.",
          code: gh("uncloud-registry/StorageBeat"),
        },
        {
          name: "Bandwidth incentive contracts",
          group: "Contracts",
          text: "The SWAP protocol contracts — chequebooks that let nodes pay each other for bandwidth off-chain, settling on Gnosis Chain only when they need to. The accounting layer beneath every Bee node.",
          open: "https://docs.ethswarm.org/docs/concepts/incentives/bandwidth-incentives",
          code: gh("ethersphere/swap-swear-and-swindle"),
        },
        {
          name: "Storage incentive contracts",
          group: "Contracts",
          text: "The contracts behind postage stamps and the redistribution game — how uploads get paid for, and how storer nodes earn by keeping chunks retrievable. Actively developed by the Swarm Foundation.",
          open: "https://docs.ethswarm.org/docs/references/smart-contracts",
          code: gh("ethersphere/storage-incentives"),
        },
        { name: "Beekeeper", group: "DevOps", open: gh("ethersphere/beekeeper"), code: gh("ethersphere/beekeeper") },
        { name: "Etherproxy", group: "DevOps", open: gh("ethersphere/etherproxy"), code: gh("ethersphere/etherproxy") },
        { name: "IPFS", group: "Migration", open: gh("ethersphere/ipfs2swarm"), code: gh("ethersphere/ipfs2swarm") },
      ],
    },
    {
      id: "libraries",
      tab: "Libs",
      title: "Libraries",
      text: "File systems, identity, structured data, group messaging",
      layout: "rows",
      filter: { caption: "Maturity level", chips: ["Stable", "Beta", "Experimental"], by: "status" },
      items: [
        {
          name: "Chat",
          status: "Beta",
          text: 'Group messaging built on Swarm\'s feed and GSOC primitives — the library layer for "I don\'t want to implement chat from scratch."',
          code: gh("Solar-Punk-Ltd/swarm-chat-js"),
        },
        {
          name: "Identity Management",
          status: "Experimental",
          text: "Portable account and identity handling, decoupled from any single app or node — the building block behind SwarmID.",
        },
        {
          name: "Forum",
          status: "Experimental",
          text: "Multi-party, threaded discussion on Swarm — the same building block underneath Devcon.buzz.",
        },
        {
          name: "Key-Value Store",
          status: "Stable",
          text: "A simple key-value interface over Swarm storage — set and get, without needing to think about chunks or addressing underneath.",
        },
        {
          name: "BeeSon",
          status: "Experimental",
          text: "A JSON-compatible serialization format designed so its elements can be verified cheaply on-chain — a base data structure for structured, verifiable records.",
          open: gh("fairDataSociety/beeson"),
          code: gh("fairDataSociety/beeson"),
        },
        {
          name: "Multichain",
          status: "Beta",
          text: "Cross-chain account and payment handling for apps that need Swarm to talk to more than one network.",
          open: gh("ethersphere/multichain-widget"),
          code: gh("ethersphere/multichain-widget"),
        },
        {
          name: "File Manager",
          status: "Stable",
          text: "A ready-made interface for organizing and browsing files stored on Swarm — the library layer behind file-manager-style apps.",
          code: gh("Solar-Punk-Ltd/file-manager-lib"),
        },
        {
          name: "Streaming",
          status: "Beta",
          text: "Audio and video streaming built on the same primitives behind Solar Punk's MSRS stack — the library layer underneath production streaming apps.",
          code: gh("Solar-Punk-Ltd/swarm-stream-js"),
        },
      ],
    },
    {
      id: "apis",
      tab: "APIs",
      title: "APIs",
      text: "The interface between your app and a node",
      layout: "rows",
      items: [
        {
          name: "Bee API",
          text: "The HTTP interface to a Bee node — upload, download, staking, postage batch management, and node monitoring, all over familiar HTTP requests.",
          open: "https://docs.ethswarm.org/api/",
          code: gh("ethersphere/bee"),
        },
        {
          name: "Bee‑js",
          text: "A JavaScript SDK for talking to a Bee node from Node.js or the browser — upload data, manage feeds, and build decentralized apps with a few lines of code rather than raw HTTP calls.",
          open: "https://bee-js.ethswarm.org/",
          code: gh("ethersphere/bee-js"),
        },
        {
          name: "Swarm‑CLI",
          text: "Command-line node management and dApp development — upload files, manage feeds and identities, and operate a node directly from the terminal.",
          open: "https://docs.ethswarm.org/docs/bee/working-with-bee/swarm-cli",
          code: gh("ethersphere/swarm-cli"),
        },
        {
          name: "Swarm MCP",
          text: "Connects AI agents and applications to read and write data on Swarm, with context-aware permissions layered on top of Bee's core components.",
          open: gh("ethersphere/swarm-mcp"),
          code: gh("ethersphere/swarm-mcp"),
        },
      ],
    },
    {
      id: "clients",
      tab: "Clients",
      title: "Clients",
      text: "What connects you to the network",
      layout: "grid",
      items: [
        {
          name: "Bee",
          span: 4,
          // From the Bee docs' introduction (docs.ethswarm.org, Concepts): Bee is the node itself (Andrea, #31).
          text: "A Swarm client implemented in Go and the foundation of the Swarm network. Bee nodes form a private, decentralized, and self-sustaining network for permissionless publishing and data storage. Built by the Swarm Foundation.",
          open: "https://docs.ethswarm.org/docs/bee/installation/getting-started",
          code: gh("ethersphere/bee"),
        },
        {
          name: "Bee‑wasm",
          span: 1,
          status: "In progress",
          text: "A WebAssembly build of Bee for browser environments.",
          code: gh("AuHau/bee-wasm-js"),
        },
        {
          name: "Swarm Desktop",
          span: 2,
          text: "A Chromium-shell desktop app running a Swarm node with a built-in interface and demo features — the best place to start for local experimentation without touching a command line.",
          // No Open in the inventory; the Desktop docs, as on Access (Gasper, 21 Oct).
          open: "https://docs.ethswarm.org/docs/desktop/introduction",
          code: gh("ethersphere/swarm-desktop"),
        },
        {
          name: "Mobile node",
          span: 1,
          status: "In progress",
          text: "Fork of the Bee client that allows mobile use.",
          code: gh("Solar-Punk-Ltd/swarm-mobile-android"),
        },
        {
          name: "weeb-3",
          span: 1,
          status: "In progress",
          text: "Lightweight client written in Rust for in-browser use.",
          code: gh("Solar-Punk-Ltd/weeb-3"),
        },
        {
          name: "Gateway node",
          span: 1,
          text: "Nodes that act as public entry points into the network without requiring users to run their own node.",
          open: "https://docs.ethswarm.org/docs/develop/gateway-proxy",
          code: gh("ethersphere/gateway-proxy"),
        },
        {
          name: "Vertex",
          span: 2,
          status: "Beta",
          text: "Unofficial Rust client maintained by community contributor mfw78. A developing alternative client.",
          code: gh("nxm-rs/vertex"),
        },
      ],
    },
  ] satisfies CatalogCategory[] as CatalogCategory[],
};

export const resources = {
  label: "Resources",
  title: "For going deeper",
  rows: [
    {
      name: "Docs",
      text: "The canonical, maintained reference for every concept and tool covered on this page.",
      destination: "docs.ethswarm.org",
      href: "https://docs.ethswarm.org/",
    },
    {
      name: "Specs",
      text: "Formal technical specifications for implementing a Swarm client or integrating Swarm into an existing system.",
      destination: "Paper Library",
      href: "/papers/protocol-specification/",
      kind: "internal",
    },
    {
      name: "Book of Swarm",
      text: "The full design rationale behind Swarm's architecture — why each piece exists, written by the person who designed most of it.",
      destination: "Paper Library",
      href: "/papers/book-of-swarm/",
      kind: "internal",
    },
    {
      name: "SWIPs",
      text: "Protocol development happens in the open — SWIPs are how the network evolves, as public, reviewable proposals rather than closed decisions.",
      destination: "GitHub",
      href: "https://github.com/ethersphere/SWIPs",
      kind: "github",
    },
  ] as Resource[],
};
