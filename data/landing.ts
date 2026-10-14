/*
 * Landing page content, from the Figma frame "landing — dark pass" (7669:10385, #16) and
 * the components it uses ("Section / Why Swarm exists" 7639:1268, "Possibility carousel"
 * Page=Landing 7639:2440–2840).
 *
 * No link on this page has a recorded destination (no annotation, no prototype link), so
 * every `href` is left out and the item shows without a link until one is given; see
 * docs/missing-content.md. "Swarm news" is not built: its headlines, authors, dates and
 * images are placeholders in the frame.
 */

export type Action = { label: string; href?: string };

export const hero = {
  title: "Decentralized server",
  text: "Everything a server does, without a single off switch.",
  primary: { label: "Read the manifesto" } as Action,
  secondary: { label: "Build on Swarm" } as Action,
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
    title: "The image is where the token says",
    problem:
      "Moxie Marlinspike minted an NFT in 2022. When OpenSea delisted it, it vanished from his wallet too — because wallets use OpenSea's API. The token was on-chain. The image was not. Ownership was decentralized. Visibility was not.",
    answer:
      "On Swarm, the content hash is the address. The image and the token point to the same thing — data identified by what it is. No hosting provider can change what the hash resolves to. No platform can make it disappear by removing a listing.",
  },
  {
    title: "Stronger the more it's needed",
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

/** "Possibility spaces" on Landing (Components 7639:2440–2840): eleven stories, each read three ways. */
export const possibilityStories: PossibilityStory[] = [
  {
    title: "Decentralized Frontend",
    state: "claimed",
    lead: "Decentralized hosting — no server to run, no middleman to depend on.",
    registers: [
      {
        label: "Vision",
        sub: "Imagine it",
        text: "A website can vanish through a suspended account, a blocked domain, or a provider outage; Swarm removes those single points of failure by not needing anyone's server in the first place.",
      },
      {
        label: "Architecture",
        sub: "Understand it",
        text: "The site is split into content-addressed chunks stored across Swarm's network; a feed points at the current version so the same link survives every future update.",
      },
      {
        label: "Development",
        sub: "Build it",
        text: "Beeport, Swarm Desktop, or swarm-cli each upload a build, buy a stamp, and point an ENS name at the result.",
      },
    ],
  },
  {
    title: "An agent that remembers, and can prove it",
    state: "open",
    lead: "A memory the agent keeps outside any app, where every entry is signed and every past entry stays readable.",
    registers: [
      {
        label: "Vision",
        sub: "Imagine it",
        text: "An agent's memory today sits in a vendor's database on a vendor's schedule, and the record of what an agent knew is written by whoever ran it; on Swarm it sits in storage nobody operates, signed by the agent's own key.",
      },
      {
        label: "Architecture",
        sub: "Understand it",
        text: "Memory is a feed of Single Owner Chunks signed by the agent's key and appended at sequential indices, with each entry's address derivable from the agent's address, the memory's name and the entry number.",
      },
      {
        label: "Development",
        sub: "Build it",
        text: "Set up the Swarm MCP server with the agent's key and the agent reaches Swarm on its own; a memory is a feed it appends to and reads back, and anyone else can read and check the same feed.",
      },
    ],
  },
  {
    title: "The conversation nobody can prove happened",
    state: "open",
    lead: "A private messenger where the network can't see who is talking, when, or that a message was sent at all.",
    registers: [
      {
        label: "Vision",
        sub: "Imagine it",
        text: "Encryption hides what you write; the servers carrying it still record who you wrote to. Swarm removes the server, and with it any trace that a message was sent.",
      },
      {
        label: "Architecture",
        sub: "Understand it",
        text: "Messages travel as content-addressed chunks through PSS and outbox feeds, leaving no sender, recipient, or timing for an observer to read.",
      },
      {
        label: "Development",
        sub: "Build it",
        text: "Keep Signal's X3DH and Double Ratchet; swap the servers for Swarm feeds and PSS.",
      },
    ],
  },
  {
    title: "Live, with nobody holding the switch",
    state: "claimed",
    lead: "A broadcast that runs from the network itself, with no platform able to end it mid-sentence or delete the recording afterwards.",
    registers: [
      {
        label: "Vision",
        sub: "Imagine it",
        text: "Going live means borrowing somebody's switch, and an archive that expires on somebody else's schedule. Swarm removes the switch.",
      },
      {
        label: "Architecture",
        sub: "Understand it",
        text: "Video segments are uploaded as erasure-coded content and the playlist is written to a Feed, so the live stream and the finished recording are one artifact at one address.",
      },
      {
        label: "Development",
        sub: "Build it",
        text: "Any HLS source in, bee-js out: segments uploaded with a redundancy level, playlist written by a feed writer, playback through hls.js or a browser light node.",
      },
    ],
  },
  {
    title: "The community that outlives its app",
    state: "open",
    lead: "Posts and replies that anyone can rebuild from public data, so no single app holds the community together.",
    registers: [
      {
        label: "Vision",
        sub: "Imagine it",
        text: "When a forum closes, the people are still there and what they built is gone, because the community and its software were one object. Swarm separates them.",
      },
      {
        label: "Architecture",
        sub: "Understand it",
        text: "Upload a signed post, broadcast its reference, let an indexer rebuild the view. Broadcasting is the choice: a full node listening on GSOC or PSS, or an on-chain event with no server node at all.",
      },
      {
        label: "Development",
        sub: "Build it",
        text: "Sign the post, upload with bee-js, then broadcast either to a collecting node or as a one-event contract call, and publish the rebuilt state to feeds.",
      },
    ],
  },
  {
    title: "History nobody has to host",
    state: "open",
    lead: "A blockchain's entire past, and public datasets like it, kept reachable by the people who use them instead of by whoever can afford the servers.",
    registers: [
      {
        label: "Vision",
        sub: "Imagine it",
        text: "A public record that everyone can check, read in practice through a handful of endpoints. Swarm changes who is allowed to pay to keep it.",
      },
      {
        label: "Architecture",
        sub: "Understand it",
        text: "Large collections of small files are solved and proven by two live datasets; chain data is not, because its query patterns, its scale and its hash function all cut against content addressing.",
      },
      {
        label: "Development",
        sub: "Build it",
        text: "The bulk-upload path exists and is worth copying; the work is an on-disk index, streaming manifest emission, split indexes and uploads fanned across several nodes.",
      },
    ],
  },
  {
    title: "Sign in without handing anything over",
    state: "claimed",
    lead: "One identity across many apps, where the data stays with the person and each app only sees the slice it is lent.",
    registers: [
      {
        label: "Vision",
        sub: "Imagine it",
        text: "Every app asks for an account, and the account is where the work ends up living. Swarm inverts it, so the store belongs to the person and the app is lent a slice.",
      },
      {
        label: "Architecture",
        sub: "Understand it",
        text: "A personal store underneath, presented as a drive; authentication leaning on the browser's own storage partitioning; sharing between people through a per-grantee key list; delegated permission still research.",
      },
      {
        label: "Development",
        sub: "Build it",
        text: "Adopt an existing identity client, gate writes on both identity and upload capability, share through swarm-cli grantee lists, and reuse the existing multi-device batch partitioning.",
      },
    ],
  },
  {
    title: "A market anyone can enter, and anyone can check",
    state: "open",
    lead: "Agents buying and selling from each other directly, where the only reviews that count are the ones a real purchase paid for.",
    registers: [
      {
        label: "Vision",
        sub: "Imagine it",
        text: "An agent about to spend money on data it cannot inspect has only a star rating to go on, computed by the party that also decides which reviews exist; here a review counts only if the reviewer really paid for the thing, and the marketplace hands over the evidence instead of a verdict.",
      },
      {
        label: "Architecture",
        sub: "Understand it",
        text: "A feed update is signed by one key and paid for by another, so the reviewer owns the review while the marketplace funds its storage against an address it cannot read; the payment that mints the right to write it is the same one that pays the marketplace's cut, and the on-chain announcement makes a missing review provable rather than merely suspected.",
      },
      {
        label: "Development",
        sub: "Build it",
        text: "swarm-ai-data-exchange has the catalogue, payment and access half working in TypeScript, including the per-seller sales-tax contracts; the reputation layer that sits on top of them is specified in detail and still open.",
      },
    ],
  },
  {
    title: "Nobody gets to redo the paperwork",
    state: "open",
    lead: "Every party in a shipment's history signs what it saw, and any single fact can be proved without opening the rest.",
    registers: [
      {
        label: "Vision",
        sub: "Imagine it",
        text: "Supply chain records are held by the parties they describe, so an inconvenient one can be revised or withheld, and proving one claim means handing over everything around it.",
      },
      {
        label: "Architecture",
        sub: "Understand it",
        text: "Records are canonically encoded typed objects, segment-aligned so one field can be proved by inclusion proof, anchored in one append-only feed per signing party.",
      },
      {
        label: "Development",
        sub: "Build it",
        text: "Serialize with BeeSon, upload with bee-js, write the reference into the party's own feed; the inclusion proofs come from bmt-js and the on-chain verifier is yours to write.",
      },
    ],
  },
  {
    title: "Look it up without asking anyone",
    state: "open",
    lead: "The lookup table is an object in the network, so an answer comes with a proof instead of a promise.",
    registers: [
      {
        label: "Vision",
        sub: "Imagine it",
        text: "Taking something off the web usually means taking it off a list, so a design that decentralises the storage and leaves the catalogue on one machine has relocated its weakest point rather than removed it.",
      },
      {
        label: "Architecture",
        sub: "Understand it",
        text: "One entry per node, one node per chunk, and the 32 bytes a contract holds as its commitment are the same 32 bytes a Bee node is handed to download the index.",
      },
      {
        label: "Development",
        sub: "Build it",
        text: "A Go library with a three-call key-value store over a Bee node and fork path proofs that emit contract calldata, and no TypeScript port, which is what a reader in a browser would need.",
      },
    ],
  },
  {
    title: "Ask for everything and know you got it",
    state: "open",
    lead: "A query comes back as a set, a count and a proof for each, so a missing row is something you catch rather than suspect.",
    registers: [
      {
        label: "Vision",
        sub: "Imagine it",
        text: "A list makes a claim about what is on it, which you can check, and a claim about what is missing, which nobody can check, and that second claim is the last trusted position in systems that have removed every other one.",
      },
      {
        label: "Architecture",
        sub: "Understand it",
        text: "Every node already stores how many entries hang beneath each of its forks, in the part of the chunk a Merkle proof can reach, so a result set can carry a proved count and an omission stops being invisible.",
      },
      {
        label: "Development",
        sub: "Build it",
        text: "Four separable pieces: repair the subtree walk, add absence and count proofs, build a trie per queryable field, and write a planner that emits its plan as an addressed document.",
      },
    ],
  },
];

export type PossibilityStory = {
  title: string;
  /** Which half of the "Build state" switch is lit. */
  state: "claimed" | "open";
  lead: string;
  registers: { label: string; sub: string; text: string; href?: string }[];
  /** "Full use case (PDF)": no file recorded yet. */
  pdf?: string;
};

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
      action: { label: "Who owns the commons?" } as Action,
    },
    {
      label: "Integrity",
      title: "Privacy and verifiable authenticity of data",
      text: "Your data is encrypted before it leaves your device. No node can read what it stores — not even yours. You choose when to be anonymous and when to prove authenticity.",
      action: { label: "Privacy, on your terms" } as Action,
    },
    {
      label: "Incentivization",
      title: "Alignment between node and network",
      text: "The network pays for what it uses. Storage and bandwidth are compensated through a cryptoeconomic system where honest participation is the most profitable strategy.",
      action: { label: "Become a peer" } as Action,
    },
    {
      label: "Impartiality",
      title: "Neutral ground for all content and voices",
      text: "Swarm doesn't moderate, discriminate, or deprioritize. Content neutrality is written into the protocol — it isn't a policy that can be reversed by a board decision or a legal letter.",
      action: { label: "Read the full argument" } as Action,
    },
  ],
};

export const book = {
  title: "The Book of Swarm",
  subtitle: "The foundation and philosophy behind the Swarm network.",
  text: "Tracing the evolution of the web from its early days to the decentralized future, the Book of Swarm explores the ideas, architecture, and economic principles that power a self-sovereign digital society. It bridges vision and engineering - from peer-to-peer incentives to privacy by design - showing how Swarm makes digital freedom technically and economically sustainable.",
  action: { label: "Read the book" } as Action,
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
  action: { label: "See what else is being built" } as Action,
};
