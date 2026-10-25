/*
 * Paper Library (/papers/), from the lo-fi frames "papers_wireframe" (7127:4598) and
 * "paper – detail" (7155:6164); no hi-fi frame yet. The papers, their PDFs and their
 * descriptions come from papers.ethswarm.org (github.com/ethersphere/research-papers,
 * cards.json), the short lines from the wireframe. Only papers with a PDF are listed: the
 * wireframe's drafts and papers without a file are in docs/missing-content.md.
 *
 * Each PDF is in public/papers/<slug>.pdf (Andrea, 24 Sep: PDFs live in the site assets,
 * served from Swarm); the detail page is /papers/<slug>/.
 */

export type Paper = {
  slug: string;
  title: string;
  authors: string;
  /** A shorter author line for the list, where the full one runs long (wireframe). */
  byline?: string;
  /** As the list shows it ("Jun 2021"). */
  date: string;
  /** The version line on the detail page, as the paper gives it. */
  version: string;
  pages: number;
  /** The line under the title in the list (wireframe). */
  line: string;
  /** The detail page's line under the title: the paper's own subtitle, where it has one. */
  subtitle?: string;
  /** A note on how current the paper is, set by the editor (wireframe: whitepaper only); [label](/path/) links. */
  note?: string;
  /** The paper's own abstract, word for word; without one, papers.ethswarm.org's description. */
  abstract: { own: boolean; text: string[] };
  /** Top-level sections, as the paper's contents list them. */
  contents: string[];
};

export type Topic = { id: string; title: string; text: string; papers: Paper[] };

const whitepaper: Paper = {
  slug: "whitepaper",
  title: "Swarm Whitepaper",
  authors: "Swarm Team",
  date: "Jun 2021",
  version: "1.0, 13 June 2021",
  pages: 13,
  line: "The original introduction to Swarm's vision, architecture, and design principles.",
  subtitle: "Storage and communication infrastructure for a self-sovereign digital society.",
  note: "Swarm's whitepaper describes the network as it launched in June 2021, and claims no more than that. The architecture it sets out still holds, but it predates the storage incentive system, where operators stake BZZ and are paid through redistribution. Its account of where Swarm's contracts are deployed is no longer current. For how the network works today, read the [Swarm Protocol Specification](/papers/protocol-specification/); for the full design, [The Book of Swarm](/papers/book-of-swarm/).",
  abstract: {
    own: true,
    text: [
      "Swarm is a peer-to-peer network of nodes that collectively provide a decentralised storage and communication service. This system is economically self-sustaining due to a built-in incentive system which is enforced through smart contracts on the Ethereum blockchain and powered by the BZZ token.",
      "In this paper, we first introduce Swarm's network layer that implements a distributed archive of fixed sized data units. Next we describe high level functionality provided by the API which renders Swarm a viable development stack and deployment environment for the decentralised web.",
    ],
  },
  contents: ["Introduction", "DISC: Distributed Immutable Store of Chunks", "Functionality of the Swarm API", "Conclusion"],
};

const bookOfSwarm: Paper = {
  slug: "book-of-swarm",
  title: "The Book of Swarm",
  authors: "Viktor Trón",
  date: "Feb 2024",
  version: "February 2024",
  pages: 292,
  line: "The comprehensive design and architecture reference for the Swarm network.",
  subtitle: "Storage and communication infrastructure for a self-sovereign digital society.",
  abstract: {
    own: false,
    text: [
      "An essential introduction to Swarm for technically inclined readers, \"The Book of Swarm\" delves into the project's design, architecture and core principles. Ideal for developers, researchers and decentralisation experts, it provides a detailed exploration of Swarm's functionality, starting with a historical context of the Web and evolving data sovereignty concepts.",
      "This book is a vital resource for those seeking to understand or contribute to the Swarm project, offering in-depth technical insights and high-level specifications.",
    ],
  },
  contents: ["The evolution", "Network", "Incentives", "Building on the DISC", "Persistence", "Developer interface"],
};

const protocolSpecification: Paper = {
  slug: "protocol-specification",
  title: "Swarm Protocol Specification",
  authors: "Swarm Research Division",
  date: "Sep 2025",
  version: "Draft of 11 September 2025",
  pages: 44,
  line: "The authoritative technical spec for the Swarm protocol.",
  abstract: {
    own: false,
    text: [
      "The Swarm Specification document is an essential resource for developers and software engineers seeking to build their own Swarm client or integrate Swarm's functionalities into their applications. This document provides a detailed exposition of the low-level implementation details of the Swarm network, its technical infrastructure, protocols, and APIs.",
      "It is aimed at readers with a solid understanding of decentralised systems and peer-to-peer technologies who require in-depth technical guidance for practical implementation. The specifications cover the aspects of data storage, content distribution and network communication within Swarm.",
    ],
  },
  contents: [
    "Protocols: transport layer, Bzz handshake, Hive, retrieval, push-syncing, pull-syncing, pricing, SWAP settlement, caching",
    "Appendix: parameter constants, price oracle, source of randomness, density-based size estimation",
  ],
};

const formalSpecification: Paper = {
  slug: "formal-specification",
  title: "Swarm Formal Specification",
  authors: "Swarm Research Division",
  date: "Aug 2025",
  version: "Draft of 12 August 2025",
  pages: 86,
  line: "Formal mathematical specification of core Swarm components.",
  abstract: {
    own: false,
    text: [
      "The Swarm Formal Specification is a comprehensive technical document that formally defines the data structures, algorithms, and game-theoretic mechanisms underlying the Swarm network. It covers the Distributed Immutable Store of Chunks (DISC), chunk addressing, Single Owner Chunks, postage stamps, and redistribution game mechanics.",
      "It also details the APIs, cryptographic primitives, and protocols used to ensure integrity, availability, and incentivization within the system.",
    ],
  },
  contents: ["Formal specification", "Data types and algorithms", "Appendix: density-based size estimation, source of randomness, parameter constants"],
};

const batchUtilisation: Paper = {
  slug: "batch-utilisation",
  title: "Batch Utilisation",
  authors: "György Barabás & Viktor Trón",
  date: "Apr 2025",
  version: "7 April 2025",
  pages: 11,
  line: "Analysis of postage stamp batch utilization rates: the relationship between batch depth, theoretical maximum volume, and the effective storage capacity users can realistically expect.",
  abstract: {
    own: false,
    text: [
      "This paper explores the effective utilization of postage batches in Swarm. It explains how batches, structured as collections of storage slots, enforce fair and detectable issuance of postage stamps across buckets.",
      "Using probabilistic models such as the negative binomial distribution and extreme value theory, it quantifies expected batch utilization and calibrates user-facing estimates of storage availability. It also discusses practical considerations such as packed address chunks and erasure coding.",
    ],
  },
  contents: ["Introduction", "The effective utilization rate", "Packed address chunks and erasure coding"],
};

const erasureCoding: Paper = {
  slug: "erasure-coding",
  title: "Non-local Redundancy: Erasure Codes and Replicas for Robust Retrieval",
  authors: "Viktor Trón, Viktor Tóth, Callum Toner, Dan Nickless, Dániel A. Nagy, Áron Fischer & György Barabás",
  byline: "Trón, Tóth, Barabás et al.",
  date: "Jan 2024",
  version: "25 January 2024",
  pages: 14,
  line: "Architecture for resilient content retrieval using Reed-Solomon erasure coding integrated into the Swarm hash tree.",
  subtitle: "Erasure coding and dispersed replicas for robust retrieval in the Swarm peer-to-peer network.",
  abstract: {
    own: true,
    text: [
      "This paper describes in detail how erasure codes are implemented in the Swarm system. First, in Section 1, we introduce erasure codes, and show how to apply them to files in Swarm (Section 2). In Section 3, we introduce security levels of data availability and derive their respective parameterisations. In Section 4, we describe a construct that enables cross-neighbourhood redundancy for singleton chunks and which completes erasure coding. Finally, in 5, we propose a number of retrieval strategies applicable to erasure-coded files.",
    ],
  },
  contents: [
    "Error correcting codes",
    "Erasure coding in the Swarm hash tree",
    "Levels of security and the number of parities",
    "Dispersed replicas",
    "Prefetching strategies for retrieval",
  ],
};

const erasureStatistics: Paper = {
  slug: "erasure-statistics",
  title: "Erasure Statistics",
  authors: "Swarm Research Division",
  date: "Mar 2025",
  version: "14 March 2025",
  pages: 8,
  line: "How many parity chunks it takes to keep data safe, modeled across error rates and file sizes.",
  abstract: {
    own: false,
    text: [
      "This document provides a statistical analysis of erasure coding in Swarm. It models the probability of data corruption under various error rates and parity configurations, using binomial distributions to estimate reliability.",
      "The study addresses how many parity chunks are required for different error tolerances and chunk counts, with results summarized in figures and tables. Separate analyses are provided for unencrypted and encrypted chunks, highlighting how parity overhead influences reliability guarantees.",
    ],
  },
  contents: [],
};

const priceOracle: Paper = {
  slug: "price-oracle",
  title: "Price Oracle",
  authors: "Swarm Research Division",
  date: "Mar 2025",
  version: "4 March 2025",
  pages: 1,
  line: "The contract that sets the price of storage, adjusting it round by round to supply and demand.",
  abstract: {
    own: false,
    text: [
      "This document describes the Swarm price oracle smart contract, which determines the unit price of storage based on the redistribution game. It introduces a price function where storage rent adapts to supply and demand, measured by the number of honest revealers in neighbourhoods.",
      "The paper defines the reactivity parameter, explains how skipped rounds are treated, and details the exponential adjustment formula for price evolution over rounds.",
    ],
  },
  contents: [],
};

const dream: Paper = {
  slug: "dream",
  title: "A Dream Come True: Deletable Content in Immutable Storage",
  authors: "Viktor Trón & Henning Diedrich",
  date: "Sep 2025",
  version: "September 2025, submitted to ACM",
  pages: 14,
  line: "Deletion by Revoking Encryption Access for Mutable resources.",
  abstract: {
    own: true,
    text: [
      "This work introduces DREAM, a novel construct that enables deletable content in otherwise immutable, decentralised storage systems such as Swarm. As an equitable and feasible response to the challenge of data destruction, DREAM reconciles the inherent persistence of content-addressed storage with the practical needs, user preferences, and legal requirements of permanent access revocation.",
      "The paper contributes a new deletion model based on access revocation, and presents a mechanism that allows data-sharing users to grant—and later rescind—access to specific data for specific consumers. The solution leverages Swarm's distributed storage architecture to introduce a procedural way to retrieve decryption keys, realised by a network protocol.",
      "The resulting system achieves the desired properties of deniability, revocability, expirability, addressability, and malleability without requiring trusted intermediaries or complex cryptographic primitives. The approach preserves the censorship resistance of decentralised systems allowing for sovereign control over data access by the original uploader, but not by any other party, thus avoiding any re-centralisation in order to achieve deletion. Security analysis shows that access revocation remains effective even under pervasive adversarial control.",
    ],
  },
  contents: ["Introduction", "Deletion and revoking access", "Construction", "Analysis", "Security", "Implementation constraints", "Conclusion"],
};

export const library = {
  label: "The research, collected",
  title: "Paper Library",
  text: "Every Swarm paper in one place, from the foundational specifications to work still in draft.",
};

export const topics: Topic[] = [
  { id: "foundational", title: "Foundational", text: "What Swarm is, and how it is specified.", papers: [whitepaper, bookOfSwarm, protocolSpecification, formalSpecification] },
  {
    id: "storage-and-incentives",
    title: "Storage and incentives",
    text: "How data is stored, paid for and kept available.",
    papers: [batchUtilisation, erasureCoding, erasureStatistics, priceOracle],
  },
  { id: "privacy-and-access", title: "Privacy and access", text: "Who can read data, and how access is given and taken back.", papers: [dream] },
];

export const papers: (Paper & { topic: string })[] = topics.flatMap((t) => t.papers.map((p) => ({ ...p, topic: t.title })));

export const paperPdf = (slug: string) => `/papers/${slug}.pdf`;
