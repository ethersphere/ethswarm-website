/*
 * Landing page content, from the Figma frame "landing — dark pass" (7669:10385, #16) and
 * the components it uses ("Section / Why Swarm exists" 7639:1268, "Possibility carousel"
 * Page=Landing 7639:2440–2840).
 *
 * Destinations from Andrea's link inventory (#20); "Read the book" opens the Book of Swarm
 * online (/book-of-swarm/, the PDF one click from there). "Swarm news" is not built: its headlines, authors, dates and
 * images are placeholders in the frame.
 */

export type Action = { label: string; href?: string };

export const hero = {
  title: "Decentralized server",
  text: "Everything a server does, without a single off switch.",
  // "Read the manifesto" removed with the manifesto PDF (Gasper, 27 Oct); Build on Swarm keeps its style.
  secondary: { label: "Build on Swarm", href: "/developer-hub/" } as Action,
};

export const why = {
  label: "Why Swarm exists",
  title: "Web2 problems,\narchitectural answers",
  text: "Each of these problem spaces exists because centralized infrastructure makes it structurally unavoidable. Here's what changes when the infrastructure does.",
};

/** "Why Swarm exists" (Components 7639:1268): eight problem / answer pairs, read in order and wrapping. */
export const whyStories: { title: string; problem: string; answer: string }[] = [
  {
    title: "Links that don't break",
    problem:
      "You bookmarked something important. An article, a tool, a piece of history. One day you went back and found a 404. The content existed. Someone decided it shouldn't anymore.",
    answer:
      "Content is addressed by what it is, not where it lives. Every chunk is identified by a hash of its own content — so it can be served by any node that holds it. No origin server to seize. No URL that breaks when a company shuts down.",
  },
  {
    title: "Nothing left to take down",
    problem:
      "On August, 2022, a developer was arrested for writing code. Within hours, Infura blocked access, and GitHub erased the repository. The blockchain itself was untouched, but the application had vanished.",
    answer:
      "Content published to Swarm is addressed by what it contains, not where it lives. Any node holding the chunks can serve it. There's no hosting account to suspend, no API to block, no company to pressure into taking it down.",
  },
  {
    title: "Your data, under your own key",
    problem:
      'You clicked "accept all." You always do. In the small print you\'d already signed over your data — your age, your politics, your fears, your habits. The free service was never free. You were the product.',
    answer:
      "ACT encrypts at the chunk level — access is controlled cryptographically, by the person who published the data. No platform owns what you store. No algorithm decides what you see. The popup is a symptom of architecture. Swarm changes the architecture.",
  },
  {
    title: "Messages no one can see sent",
    problem:
      "End-to-end encryption protects what you said. It doesn't protect that you said it, when, or to whom. The metadata is the message.",
    answer:
      "PSS disguises messages as ordinary chunk traffic. An observer can't tell that a message was sent — not just what it contained. The act of communication is itself invisible. No server in the loop. No metadata trail to hand over.",
  },
  {
    title: "Pay once, serve everyone",
    problem:
      "Go viral in the early web and you paid for it — bandwidth bills that scaled with every new reader, until the page went offline under the load. The platforms solved that. In exchange, they kept the audience.",
    answer:
      "Postage stamps prepay for storage once. After that, serving costs the publisher nothing — regardless of how many times the content is retrieved. As demand grows, so does distribution. The network handles it. The publisher doesn't pay again.",
  },
  {
    title: "A hash means one image, forever",
    problem:
      "Moxie Marlinspike minted an NFT in 2022. When OpenSea delisted it, it vanished from his wallet too — because wallets use OpenSea's API. The token was on-chain. The image was not. Ownership was decentralized. Visibility was not.",
    answer:
      "On Swarm, the content hash is the address. The image and the token point to the same thing — data identified by what it is. No hosting provider can change what the hash resolves to. No platform can make it disappear by removing a listing.",
  },
  {
    title: "Popular content spreads itself",
    problem:
      "In centralized systems, demand is a vulnerability. High traffic crashes servers. DDoS attacks flood them until they stop. The moment everyone needs the service is the moment it fails.",
    answer:
      "In Swarm, demand creates resilience. As chunks are retrieved, nodes cache them, spreading copies across the network. The more a file is requested, the more widely distributed it becomes. The system grows stronger under load — not weaker.",
  },
  {
    title: "A commons the network keeps",
    problem:
      "Wikipedia exists because a foundation keeps paying. OpenStreetMap persists because volunteers keep the lights on. The knowledge commons is only as permanent as whoever happens to be funding it this year.",
    answer:
      "Permissionless participation means anyone can contribute storage, anyone can retrieve — no approval, no account, no single institution holding the keys. A commons on Swarm is maintained by the network itself. It outlives any particular funder.",
  },
];

export const possibility = {
  label: "Possibility spaces",
  title: "What can you build on Swarm today?",
  text: "Each story here reads three ways: imagine it, understand it, build it. Start with the one that fits you; each leads to the page that tells it in full.",
};

export const principles = {
  label: "Core principles",
  title: "Built on values, not policies",
  rows: [
    {
      label: "Inclusivity",
      title: "Open participation without permission",
      text: "Anyone can join, publish, or provide resources without asking permission or fitting a platform's profile. No accounts. No gatekeepers. No terms that can be changed unilaterally.",
      action: { label: "Who owns the commons?", href: "/vision/#the-collective-mind-of-the-internet" } as Action,
    },
    {
      label: "Integrity",
      title: "Privacy and verifiable authenticity of data",
      text: "Your data is encrypted before it leaves your device. No node can read what it stores — not even yours. You choose when to be anonymous and when to prove authenticity.",
      action: { label: "Privacy, on your terms", href: "/inside-swarm/#privacy-by-design" } as Action,
    },
    {
      label: "Incentivization",
      title: "Alignment between node and network",
      text: "The network pays for what it uses. Storage and bandwidth are compensated through a cryptoeconomic system where honest participation is the most profitable strategy.",
      action: { label: "Become a peer", href: "/run-a-node/" } as Action,
    },
    {
      label: "Impartiality",
      title: "Neutral ground for all content and voices",
      text: "Swarm doesn't moderate, discriminate, or deprioritize. Content neutrality is written into the protocol — it isn't a policy that can be reversed by a board decision or a legal letter.",
      action: { label: "Read the full argument", href: "/vision/#manifesto" } as Action,
    },
  ],
};

export const book = {
  title: "The Book of Swarm",
  subtitle: "The foundation and philosophy behind the Swarm network.",
  text: "Tracing the evolution of the web from its early days to the decentralized future, the Book of Swarm explores the ideas, architecture, and economic principles that power a self-sovereign digital society. It bridges vision and engineering - from peer-to-peer incentives to privacy by design - showing how Swarm makes digital freedom technically and economically sustainable.",
  action: { label: "Read the book", href: "/book-of-swarm/" } as Action,
};

/** "Ecosystem highlights": six cards on bg/surface-quiet. Logos in public/images/landing/. */
export const ecosystem = {
  title: "Ecosystem Highlights",
  cards: [
    {
      role: "Grantee",
      name: "Metaprovide",
      logo: "metaprovide",
      text: "Migrating from IPFS to Swarm without changing your endpoints. IPSH keeps familiar protocols intact while adding Swarm's built-in storage incentives underneath.",
    },
    {
      role: "Ecosystem partner",
      name: "Solar Punk",
      logo: "solar-punk",
      text: "Open-source libraries for audio, video, and group chat that run without central servers. Middleware for developers building censorship-resistant multimedia applications on Swarm.",
    },
    {
      role: "Fellowship",
      name: "Datafund",
      logo: "datafund",
      text: "Tooling for tracking data and model provenance in AI applications, built on Swarm's decentralised storage. Focused on auditability, ethical compliance, and secure data lineage for AI workflows.",
    },
    {
      role: "Collaboration",
      name: "Shtuka Research",
      logo: "shtuka",
      text: "A year-long programme of econometric and mechanism design research supporting Swarm's tokenomics. Monthly reports and open community discussion on the Research channel.",
    },
    {
      role: "Grantee",
      name: "Etherna",
      logo: "etherna",
      text: "Decentralised video streaming and on-demand playback, built directly on the Swarm network. A working video platform and Gateway-as-a-Service for accessing decentralised content today.",
    },
    {
      role: "Ecosystem partner",
      name: "Fair Data Society",
      logo: "fair-data-society",
      text: "Infrastructure and dApps for a fairer data economy, built on the principle of digital sovereignty. A coordinated network using Swarm as the foundation for human-rights-aligned data tools.",
    },
  ],
  action: { label: "See what else is being built", href: "/collaborations/#whats-being-built" } as Action,
};
