/*
 * Inside Swarm page content, from the Figma frame "inside swarm — full page, rules applied"
 * (7649:9878, #18). The stories under "Possibility spaces" are shared (data/possibility.ts).
 * The eight animation slots are empty in the frame; the animations came separately (Inside
 * Swarm graphics, 19 Oct). `media` names each one, `animation` is its file in
 * public/animations/.
 */

export const hero = {
  label: "Inside Swarm",
  title: "Run by everyone, hosted by no one",
  text: "Every file is found by what it contains, not by where it sits, so no single machine has to be online for it to exist.",
};

export const glance = {
  title: "Swarm network at a glance",
  items: [
    {
      label: "User-run network",
      title: "Independent participants,\nno single company",
      text: "Availability and access don't depend on any one vendor. If some nodes go offline, the network continues — there's no central switch to turn off.",
    },
    {
      label: "Permissionless",
      title: "No gatekeeper decides\nwho can participate",
      text: "Publish, retrieve, or run infrastructure without asking for approval. Participation is open by design. It’s written into the protocol.",
    },
    {
      label: "Bee client",
      title: "The software connecting \nyou to Swarm",
      text: "Bee is the node software. Run it to become a peer in the network rather than a user of someone else's infrastructure.",
    },
    {
      label: "Content addressing",
      title: "Links that point to data,\nnot servers",
      text: "A content hash address means: \"fetch this exact data from whichever computers have it.\" Links can't break because a server went down. Content can't be silently replaced.",
    },
    {
      label: "Incentive mechanism",
      title: "Bandwidth is paid for.\nStorage is rewarded.",
      text: "Publishers buy postage stamps to upload data. Payments flowing through the network's incentive mechanism are distributed to nodes that store data reliably.",
    },
    {
      label: "Erasure coding",
      title: "Data survives even\nwhen nodes don’t",
      text: "Chunks are stored with enough redundancy that the original can be reconstructed from partial copies. Data stays safe even if several nodes go offline at once.",
    },
  ],
};

export const bee = {
  label: "The Bee client",
  title: "Everything runs in Bee",
  text: "Every primitive that makes Swarm distinct is implemented in a single piece of open-source software. When you run Bee, you become a peer in the same network everyone else is building on.",
  /* The narrow drawing's modules (INSIDE SWARM · 390, 8034:6320), top to bottom, alternating
     sides of the spine: name, what it is, its steps as the drawing writes them (`lit`: the step it
     highlights). */
  modules: [
    { name: "SWAP", what: "Bandwidth settlement", steps: ["TRAFFIC IN", "CHEQUE OUT"] },
    { name: "Content addressing", what: "Links that can't break", steps: ["CONTENT", "HASH", "9f3a...c7e2"] },
    { name: "Feeds", what: "One link, new content", steps: ["SIGN", "UPDATE", "FIND"], lit: "UPDATE" },
    { name: "Access control", what: "Choose who can read", steps: ["ENCRYPT", "GRANT", "READ", "REVOKE"], lit: "GRANT" },
    { name: "GSOC", what: "Many senders, one node", steps: ["POST", "SYNC", "RECEIVE"], lit: "POST" },
    { name: "PSS", what: "Private messaging", steps: ["ENCRYPT", "ROUTE", "DELIVER"], lit: "ROUTE" },
    { name: "Postage stamps", what: "Prepaid storage", steps: ["BUY", "APPLY", "STORE"], lit: "APPLY" },
    { name: "Erasure coding", what: "Resilient storage", steps: ["SPLIT", "ADD SPARES", "REBUILD"] },
  ] as { name: string; what: string; steps: string[]; lit?: string }[],
};

export const dataMoves = {
  label: "How data moves in the network",
  title: "From upload to retrieval — no server required",
  text: "When you upload data to Swarm, a precise sequence of events ensures every chunk finds a home and can be retrieved by anyone with the address. Here's what happens.",
  steps: [
    {
      tab: "01 — Upload",
      title: "Your file is split and prepared for the network",
      text: [
        "When data is uploaded, Bee splits it into 4KB chunks. Each chunk is assigned a content-derived address — a hash of its own content — so its identity is inseparable from what it contains. One extra chunk, the root chunk, holds nothing but the addresses of the others, so a single address stands for the whole file. The full set of chunks is then ready to be pushed.",
      ],
      media: "push sync",
      animation: "push-sync",
    },
    {
      tab: "02 — Redundancy",
      title: "More chunks, more protection — chosen at upload, not added later",
      text: [
        "Erasure coding is optional and chosen by the uploader. By selecting a redundancy level — from None to Paranoid — you trade cost for resilience. At Strong, any 107 of 128 chunks are enough to recover the full data. At Paranoid, half the chunks can disappear and recovery is still possible. The overhead is real: around 8% extra at Medium, 237% at Paranoid. The choice is made once, before anything is sent.",
        "No redundancy by default. If no level is specified, chunks are pushed to the network as-is. Redundancy only applies when explicitly enabled at upload time.",
      ],
      media: "erasure coding",
      animation: "erasure-coding",
    },
    {
      tab: "03 — Routing",
      title: "Forwarding Kademlia: the brain of the network",
      text: [
        "Swarm organizes itself like a map. Every node has an overlay address, and every chunk has an address in the same namespace. Each node is responsible for the chunks closest to its own address. When routing a request, nodes forward it to whoever is closest to the target — no central index needed. The number of hops is logarithmic, so the network stays fast even at scale. Nodes don't choose what they store: they hold whatever falls into their part of the address space.",
      ],
      media: "Kademlia routing",
      animation: "routing",
    },
    {
      tab: "04 — Sync",
      title: "Full nodes sync the chunks they’re responsible for",
      text: [
        "Once a chunk reaches its destination neighborhood, pull-sync kicks in. Each full node in the neighborhood actively pulls any chunks it's missing from peers, creating independent copies across the neighborhood. Where erasure coding was used, the neighborhood collectively holds more pieces than any single node needs — so the neighborhood can survive node loss without losing the ability to serve the data. When nodes leave or join, coverage repairs itself automatically.",
      ],
      media: "sync",
      animation: "sync",
    },
    {
      tab: "05 — Retrieval",
      title: "Anyone can fetch the data — fast",
      text: [
        "When someone requests a file, Swarm resolves the content hash into the required chunks and routes each request toward the responsible neighborhood. Chunks are returned along the same forwarding path and reassembled locally. The request targets the data itself, not a specific machine.",
      ],
      media: "retrieval",
      animation: "retrieval",
    },
  ],
};

export const incentives = {
  label: "Incentive design",
  title: "The network is designed to fund itself",
  text: "Storage isn’t free — and we won’t pretend otherwise. Reading from Swarm costs nothing. Storing data is paid for like rent: you choose how long it's kept, and top up to keep it longer. That money pays the nodes that store your data, and they only earn it by doing the work.",
  /** The last words, "Tokenomics page", link to /tokenomics/. */
  more: "Pricing, rewards and the token are covered in more detail on the Tokenomics page",
  rows: [
    { label: "DOWNLOADS", title: "Free", text: "Anyone can retrieve public content without a wallet or tokens." },
    {
      label: "STORAGE",
      title: "Rented",
      text: "You pay for how long data is kept. Prices adjust automatically: more demand, higher price; more nodes, lower price.",
    },
    { label: "WHO EARNS", title: "Node operators", text: "Nodes that store data and pass it along are paid from what uploaders spend." },
    {
      label: "KEEPING IT HONEST",
      title: "Verified",
      text: "Nodes regularly have to prove they still hold the data they're paid to keep. Nodes that don't are frozen out.",
    },
  ],
};

export const privacy = {
  label: "Privacy by design",
  title: "Control, consent, and protection from silent exploitation",
  text: "Privacy on Swarm isn't a single switch — it's a set of tools you choose to use. The network is public by default; the primitives below give you control over who can access what, and on whose terms.",
  items: [
    {
      label: "E2EE — CONFIDENTIALITY",
      title: "Encrypted storage on a public network",
      text: "Swarm can store encrypted data so only people with the key can read it — even though the network itself is public. This shifts privacy from trusting a host to controlling keys. Storage and delivery can be decentralised without exposing the contents.",
      media: "E2EE",
      animation: "e2ee",
    },
    {
      label: "ACT — CONSENT AND ACCESS",
      title: "Cryptographic permissions, not platform accounts",
      text: "Access Control Trie lets builders define who is allowed to access what, using cryptographic permissions rather than platform accounts. It enables subscriptions, gated access, and private sharing — without a central authority deciding who gets in.",
      media: "ACT",
      animation: "act",
    },
    {
      label: "FEEDS — UPDATABLE CONTENT",
      title: "Dynamic content without breaking links",
      text: "Feeds are signed, versioned pointers — a stable reference that can publish new versions over time without breaking links. Updates are authenticated, not silently replaced by a host. You can build profiles, indexes, and websites that evolve while remaining verifiably yours.",
      media: "feeds",
      animation: "feeds",
    },
  ],
  note: "A note on full privacy: Light and ultra-light nodes are always the originator of their requests — they don't benefit from plausible deniability. PSS private messaging is only available to full nodes.",
};

export const possibility = {
  label: "Possibility spaces — Architecture",
  title: "How Swarm’s architecture supports a better web",
  text: "Each story here reads three ways: imagine it, understand it, build it. This page leads with understanding it: the parts of Swarm that make it possible.",
};

export const comparison = {
  label: "How Swarm differs",
  title: "Honest comparison with alternative approaches",
  text: "The devil is in the details. The differences that matter are in the incentive design, privacy primitives, and what the network can actually do today.",
  columns: ["Swarm", "IPFS", "Filecoin", "Arweave"],
  rows: [
    {
      feature: "Storage incentives",
      values: [
        "Built-in redistribution game, automatic",
        "None by default",
        "Deal-based, requires negotiation",
        "Endowment model, one-time payment",
      ],
    },
    { feature: "Bandwidth incentives", values: ["SWAP — automatic, peer-to-peer", "None", "None for retrieval", "None"] },
    {
      feature: "Privacy primitives",
      values: ["E2EE, ACT, plausible deniability (full node)", "None built-in", "None built-in", "None built-in"],
    },
    { feature: "Private messaging", values: ["PSS (full nodes)", "libp2p pubsub only", "None", "None"] },
    { feature: "Mutable content", values: ["Feeds (signed, updateable)", "IPNS (slower, less reliable)", "Limited", "None"] },
    {
      feature: "Upload cost model",
      values: [
        "Postage stamps (prepay for time)",
        "Free (no persistence guarantee)",
        "Storage deals (market-based)",
        "One-time permanent payment",
      ],
    },
    {
      feature: "Node incentive to store",
      /* the pinned column's shorter label at 390 (8034:6817) */
      short: "Incentive to store",
      values: ["Yes — redistribution rewards", "No", "Yes — deal payments", "Yes — endowment interest"],
    },
    {
      feature: "Developer maturity",
      values: ["Growing ecosystem, active development", "Large ecosystem, widely adopted", "Maturing", "Niche but growing"],
    },
  ],
  note: "IPFS has the largest developer ecosystem today. Swarm's advantage is in its integrated incentive system, privacy primitives, and bandwidth compensation — features IPFS lacks by design.",
};
