/*
 * Collaborations page content, from the Figma frame "collaborations — dark pass"
 * (7523:2789). Destinations are the URLs recorded on each card in Figma.
 *
 * Waiting for content (marked "Needs input" in Figma, #10): a field left out here is
 * simply not shown. Anythread, Shtuka Email and X402 have no role, tag or text yet;
 * Fair Food Data and Source Link no text; Fair Data Society no "In context" line.
 * bChan, SwarmID, Wholesum Network and DeBoot / Uncloud have no destination. The row repos
 * come from Andrea's link inventory (#20); Freedom Browser goes to its download page (Andrea's
 * annotation, 19 Oct). SwarmID and Swarm in the browser have none yet. A row or card
 * without an href is plain text until it has one.
 */

export type Project = { name: string; role?: string; tag?: string; text?: string; context?: string; href?: string };
export type Category = { name: string; lead: string; projects: Project[] };

/** "Projects by use case": one tab and one panel per category. */
export const categories: Category[] = [
  {
    name: "Streaming & media",
    lead: "Censorship-resistant audio, video, and live broadcast — no CDN, no central server",
    projects: [
      {
        name: "Solar Punk",
        role: "ECOSYSTEM PARTNER",
        tag: "LIVE STREAMING",
        text: "Solar Punk builds the middleware layer that makes multimedia possible on Swarm. Their open-source libraries — audio/video streaming, group chat, the comment system — are what other developers build on top of. Their B2B streaming stack (MSRS) is already in production: CryptoMondays runs decentralized live and VOD with chat, no cloud infrastructure. DevCon.buzz, their conference social app, has run server-free at EthPrague, Devconnect Buenos Aires, and Budapest Blockchain Week.",
        context: "Solar Punk's libraries are the foundation every other streaming project here builds on. MSRS is the first production proof at commercial scale.",
        href: "https://solarpunk.buzz/",
      },
      {
        name: "Etherna",
        role: "GRANTEE",
        tag: "VIDEO PLATFORM & TOOLKIT",
        text: "Decentralized video platform and developer toolkit. Provides BeeNet, Beehive Manager, and an upload/streaming gateway so developers can build on Swarm without running a local node. Hosted the Devconnect Southeast Asia video archive on Swarm.",
        context: "The closest thing to a YouTube alternative on Swarm — proven at conference scale.",
        href: "https://etherna.io/",
      },
      {
        name: "Decast",
        role: "GRANTEE",
        tag: "LIVE EVENTS",
        text: "Decentralized live casting and media storage platform by VideoWiki. User-owned data, secure management via APIs and browser extensions, multiple export containers. Live at decast.live.",
        context: "Live event footage usually lives wherever the platform that hosted the stream decides to keep it. Decast stores it under the organizer's own control instead.",
        href: "https://decast.live/",
      },
    ],
  },
  {
    name: "Communication without a server",
    lead: "Chat, messaging, and social forums that persist on Swarm with no infrastructure to take down",
    projects: [
      {
        name: "Solar Punk",
        role: "ECOSYSTEM PARTNER",
        tag: "SOCIAL / CHAT",
        text: "Solar Punk's communication work centers on DevCon.buzz — a conference social app with chat rooms, threads, and emoji reactions, running entirely on Swarm. The underlying swarm‑chat-js library is open source. The longer-term vision is Signal on Swarm: end-to-end encrypted messaging using the X3DH and Double Ratchet, fully decentralized, fully serverless.",
        context: "Real-time social without a server is one of the hardest problems in decentralized systems. DevCon.buzz proves it's solvable — Signal on Swarm is where the ambition points next.",
        href: "https://solarpunk.buzz/",
      },
      {
        name: "bChan",
        role: "FOUNDATION PROTOTYPE",
        tag: "ANONYMOUS FORUM",
        text: "A fully decentralized, anonymous forum hosted on Swarm. Post images, text, and links across threads. Originally accessible only through local nodes; now available via the gateway at bchan.bzz.limo. Built by the Foundation's own team as a proof of concept for open, censorship-resistant public discourse.",
        context: "No account, no moderator, no company to pressure into taking it down — bChan is what public discourse looks like with the usual chokepoints removed.",
      },
      {
        name: "Anythread",
        href: "https://github.com/anythread/zerodash",
      },
      {
        name: "Shtuka Email",
        href: "https://paragraph.com/@shtuka",
      },
      {
        name: "X402",
        href: "https://x402.org/",
      },
    ],
  },
  {
    name: "AI agent memory & economy",
    lead: "Persistent memory and payments for autonomous agents",
    projects: [
      {
        name: "Datafund",
        role: "FELLOW",
        tag: "AI PROVENANCE",
        text: "Datafund's MCP (Model Context Protocol) server lets AI frameworks treat Swarm as durable memory — agents can buy storage, write immutable logs, and maintain mutable state via Feeds, live at provenance.datafund.io.",
        context: "Agents that can read and write their own persistent memory, without a cloud account behind them, is a small but real step toward AI systems that don't depend on a platform to keep functioning.",
        href: "https://datafund.io/",
      },
      {
        name: "Solar Punk + Hashgraph + ElizaOS",
        role: "ECOSYSTEM PARTNER",
        tag: "AGENT STORAGE",
        text: "Swarm MCP is the standard adapter that lets AI frameworks treat Swarm as durable memory — agents can buy storage, write immutable logs, and maintain mutable state via Feeds. The Hashgraph Desktop plugin and ElizaOS plugin are both shipped. The x402 payment protocol, demoed at the January 2026 Community Call, adds a native pay → upload → share flow for AI economies.",
        context: "Three shipped agent integrations in under a year. Swarm is becoming the default decentralized memory layer for agent builders.",
        href: "https://solarpunk.buzz/",
      },
    ],
  },
  {
    name: "Data provenance & data marketplace",
    lead: "Sensitive data where consent is enforced by cryptography",
    projects: [
      {
        name: "Datafund",
        role: "ECOSYSTEM PARTNER",
        tag: "PROVENANCE",
        text: "Datafund's provenance toolkit — gateway, CLI, and MCP server — attaches verifiable metadata to data stored on Swarm, creating an immutable audit trail for where training data came from and how models were produced. Also building Hubee Registry, a public decentralized registry for AI models and datasets with live on-chain accessibility. Swarm fellow since December 2024.",
        context: "Verifiable provenance means AI teams and regulators can trust where training data came from without taking anyone's word for it.",
        href: "https://datafund.io/",
      },
      {
        name: "TalTech",
        role: "ECOSYSTEM PARTNER",
        tag: "HEALTH DATA",
        text: "Professor Toomas Klementi from Tallinn University of Technology presented at the December 2025 Solstice Call: a self-sovereign sensitive data wallet for scientific and health data. ACT manages consent cryptographically — access can be granted or revoked without trusting any intermediary. Swarm stores the encrypted pieces; the user keeps the key.",
        context: "Patients owning their data with consent enforced by cryptography — not a GDPR checkbox — is a genuinely different model.",
        href: "https://taltech.ee/",
      },
      {
        name: "EnergonX",
        role: "GRANTEE",
        tag: "CLEAN ENERGY RECORDS",
        text: "Fair, location-aware hydrogen trading platform. Uses Swarm to store and retrieve Production Certificates and Guarantees of Origin — documents that prove clean energy provenance across supply chains. Censorship-resistant infrastructure for records that need to outlive the companies that created them.",
        context: "Energy certificates are only as trustworthy as the system holding them. Storing them where no single company controls the record makes the provenance claim verifiable, not just stated.",
        href: "https://energonx.com/",
      },
      {
        name: "Fair Food Data",
        role: "ECOSYSTEM PARTNER",
        tag: "FEEDCHAIN",
        href: "https://fairfooddata.org/",
      },
      {
        name: "Source Link",
        role: "ECOSYSTEM PARTNER",
        tag: "PERISHABLE PRODUCE SUPPLY CHAIN",
        href: "https://sourcelink.io/",
      },
    ],
  },
  {
    name: "Open knowledge & public data commons",
    lead: "Public data that persists without an institution paying to keep it alive",
    projects: [
      {
        name: "Kiwix",
        role: "GRANTEE",
        tag: "PUBLIC ARCHIVE",
        text: "Offline data archiver bringing Wikipedia and other open knowledge to Swarm. The full Wikipedia archive is stored on the network and accessible via Swarm Desktop. Partnership since 2022. The OpenStreetMap archive is also maintained on Swarm, as a tribute to community member ldeffenb who built and maintained it.",
        context: "Wikipedia on Swarm demonstrates that large, collectively valuable datasets can persist without an institution paying to host them.",
        href: "https://kiwix.org/",
      },
      {
        name: "Fair Data Society",
        role: "GRANTEE",
        tag: "DATA SOVEREIGNTY",
        text: "Coordinated network building infrastructure and dApps for a fairer data economy. Promotes digital sovereignty and human rights through decentralized technology.",
        href: "https://fairdatasociety.org/",
      },
    ],
  },
  {
    name: "Core extensions",
    lead: "These projects don't target a single use case — they add new capabilities to the platform itself, ones other builders can then use.",
    projects: [
      {
        name: "Metaprovide",
        role: "GRANTEE",
        tag: "IPFS MIGRATION",
        text: "Building IPSH — an IPFS-compatible protocol that exposes familiar endpoints while persisting data on Swarm. Positioned as a practical alternative to centralized pinning services: meet IPFS developers where they are, offer real persistence guarantees. Also HejBit: Swarm storage for Nextcloud and WordPress without wallets. Both open source.",
        context: "IPSH converts IPFS users to Swarm without asking them to change their stack or learn a new API.",
        href: "https://github.com/MetaProvide/nextcloud-swarm-plugin",
      },
      {
        name: "SwarmID",
        role: "GRANTEE - SNAHA",
        tag: "IDENTITY",
        text: "A portable identity layer for Swarm applications: master identity → personas → session keys. Accounts via Ethereum wallet or passkey; multiple identities under one account; local and network-synced modes. APIs cover chunks, files, feeds, and ACT. Demoed live at the February 2026 Community Call.",
        context: "SwarmID is what makes subscriptions, token-gating, and creator monetization possible on Swarm — identity that attaches to people, not to nodes.",
      },
      {
        name: "Wholesum Network",
        role: "GRANTEE",
        tag: "P2P COMPUTE",
        text: "P2P verifiable computing network where clients announce compute needs and servers respond with offers. Integrates Swarm for decentralized storage of compute artifacts, results, and provenance records.",
        context: "Verifiable compute needs somewhere to put its proofs that can't be quietly altered after the fact — that's the job Swarm does here.",
        // No URL: the implementation note records only "the project's own site" (13 Oct).
      },
      {
        name: "DeBoot / Uncloud",
        role: "GRANTEE",
        tag: "CONTAINER STORAGE",
        text: "Built a custom Swarm storage driver for Docker registries — container images stored and distributed via Swarm.",
        context: "If Docker registries can run on Swarm, decentralized storage reaches millions of DevOps workflows without any user action.",
      },
    ],
  },
];

/** Status words are plain labels at three brightness levels: early dim, active mid, done bright. */
export type Status = { label: string; tone: "early" | "active" | "done" };

/** `short`: the destination at 768, where the link has a fixed 96 lane (Andrea, #74): "GitHub", "Demo", "Download". */
export type Row = { name: string; by: string; text: string; status: Status; destination?: string; short?: string; href?: string };

/** "Rebuilding the client". */
export const clients: Row[] = [
  { name: "Vertex", by: "mfw78", text: "An independent Rust implementation of a Swarm node, built outside the Foundation.", status: { label: "Beta", tone: "active" }, destination: "Repo on GitHub", short: "GitHub", href: "https://github.com/nxm-rs/vertex" },
  { name: "weeb-3", by: "Community", text: "A lightweight client written in Rust, for running a node inside the browser.", status: { label: "In progress", tone: "early" }, destination: "Repo on GitHub", short: "GitHub", href: "https://github.com/Solar-Punk-Ltd/weeb-3" },
  { name: "Bee-wasm", by: "Community", text: "A WebAssembly build of Bee, so a node can run in a browser environment.", status: { label: "In progress", tone: "early" }, destination: "Repo on GitHub", short: "GitHub", href: "https://github.com/AuHau/bee-wasm-js" },
  { name: "Freedom Browser", by: "Community", text: "A browser with a Swarm node built in.", status: { label: "In progress", tone: "early" }, destination: "Download Freedom Browser", short: "Download", href: "https://freedombrowser.eth.limo/#download" },
  { name: "Mobile node", by: "Community", text: "A fork of the Bee client that allows mobile use.", status: { label: "In progress", tone: "early" }, destination: "Repo on GitHub", short: "GitHub", href: "https://github.com/Solar-Punk-Ltd/swarm-mobile-android" },
  { name: "Gateway node", by: "Community", text: "Nodes that act as public entry points into the network without requiring users to run their own node.", status: { label: "Live", tone: "done" }, destination: "Repo on GitHub", short: "GitHub", href: "https://github.com/ethersphere/gateway-proxy" },
];

/** "What's about to ship". */
export const horizon: Row[] = [
  {
    name: "Swarm Mobile",
    by: "Solar Punk",
    text: "A working Android app running a light or ultra-light node, with stamp creation and file upload through Android's share menu. The repo is open for developers to build on.",
    status: { label: "Demoed", tone: "active" },
    destination: "Repo on GitHub",
    short: "GitHub",
    href: "https://github.com/Solar-Punk-Ltd/swarm-mobile-android",
  },
  {
    name: "SwarmID",
    by: "Snaha",
    text: "A JavaScript library and account interface that separates identity from infrastructure: one master identity, personas and session keys, via wallet or passkey.",
    status: { label: "Demoed", tone: "active" },
    // The demo's entry in the Media Archive (Andrea, 19 Oct), not an external video host:
    // no link until that page is built.
    destination: "Watch the demo",
    short: "Demo",
  },
  {
    name: "Swarm in the browser",
    by: "Community-led",
    text: "Three community efforts are bringing a Bee node into the browser: the Freedom Browser, a Rust client, and a WebAssembly Bee client. Bee 2.7 shipped the protocol groundwork.",
    status: { label: "In progress", tone: "active" },
    // As SwarmID: its Media Archive entry, once that page exists.
    destination: "Watch the demo",
    short: "Demo",
  },
];

/** "This month in the ecosystem". */
export const thisMonth = [
  { topic: "AI agent memory", name: "Datafund", text: "Data and model provenance toolkit advancing under fellowship — tracking AI data origins with records stored immutably on Swarm." },
  { topic: "Identity management", name: "Snaha", text: "SwarmID demoed live at the February Community Call — portable identity across apps and devices, PoC target end of March 2026." },
  { topic: "Unstoppable frontends", name: "Metaprovide", text: "IPSH enters QA — IPFS-compatible protocol bridging existing pinning infrastructure to Swarm, now open source for community deployment." },
  { topic: "Tokenomics research", name: "Shtuka", text: "Swarmonomics program continues — monthly econometric reports on BZZ market dynamics and storage price calibration now public." },
];

/** The hero figures, counted from the lists above so they cannot drift from them. */
export const figures = [
  { value: new Set(categories.flatMap((category) => category.projects.map((project) => project.name))).size, label: "Active projects" },
  { value: categories[categories.length - 1].projects.length, label: "Core extensions" },
  { value: clients.length, label: "Client implementations" },
];
