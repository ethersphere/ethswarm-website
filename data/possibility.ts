/*
 * "Possibility spaces": the stories shared by Landing (#16), Inside Swarm (#18) and Vision
 * (#17), written once. No register row, PDF or diagram source has a recorded destination.
 */

export type PossibilityStory = {
  title: string;
  /** Which half of the "Build state" switch is lit. */
  state: "claimed" | "open";
  lead: string;
  registers: { label: string; sub: string; text: string; href?: string }[];
  /** "Full use case (PDF)": no file recorded yet. */
  pdf?: string;
  /** Inside Swarm: the architecture reading in full, its building blocks and its diagram label. */
  architecture: { text: string; chips: string[]; figure: string };
};

/**
 * The eleven stories, as on Landing (Components 7639:2440–2840) and Inside Swarm (7639:2022–2402,
 * expanded 7639:3716–4096). Inside Swarm leads with the architecture reading at full length.
 */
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
    architecture: {
      text: "A site on Swarm doesn't live on a server. Uploading it splits the files into fixed-size chunks, each addressed by the hash of its own contents, and scatters them across Swarm's shared storage layer, the same layer every other piece of content on the network uses. No single node holds the whole site, and no single node needs to be reachable for someone else to load it; a chunk is served by whichever nodes happen to be holding it.\nA root manifest ties the chunks back together: it's the map from a file path like /index.html or /assets/logo.svg to the chunks that hold it, so a single reference is enough to reconstruct the entire site. Uploaded once, that manifest reference would normally be fixed forever — a new version would mean a new, different reference.\nA feed makes it possible to update. A feed is a Single Owner Chunk that only the site's owner can write to, holding a pointer to the current manifest. Publishing a new build means writing a new manifest reference to the feed; the feed's own address doesn't change, so a link shared once keeps resolving to whatever the latest version is.\nKeeping all of this available costs postage stamps, paid upfront by whoever uploads the site, funding the nodes that store the chunks for the stamp's duration. This replaces a hosting bill: instead of paying a company every month to keep a server running, a stamp pays the network directly, for a duration chosen at upload time and extendable later. For a human-readable address, the feed can be linked to an ENS name, so a hash-based reference resolves from something like yourname.eth instead.",
      chips: ["Content addressing", "DISC storage", "Manifests", "Feeds / Single Owner Chunks", "Postage stamps"],
      figure: "FIG. 01 ref d98b…684f",
    },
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
    architecture: {
      text: "A memory on Swarm is a feed: a named, append-only log that one key writes and anyone can read. Everything underneath serves those two properties.\nData uploaded to Swarm is split into chunks addressed by the hash of their own contents and spread across the network's independent nodes, so an address is a statement about content rather than a location. A feed builds on that: it is a series of Single Owner Chunks signed by an Ethereum keypair, identified by the owner's address and a topic, where the topic is a 32-byte value derived from whatever name the memory is given. The name is the agent's own choice, and the same name always derives the same topic, so a memory called something like agent_log or project-notes has an address that can be worked out again later instead of a random number somebody has to keep track of.\nEach update is written at the next index in sequence, and a chunk's address is the hash of its topic-and-index identifier together with the owner's address. So the location of entry 41 of a given memory follows from public information alone: no index service, no registry, no gateway that has to cooperate. Because each entry is signed, a reader can confirm both that it came from the agent's private key and that it arrived unaltered, and nobody else can append to the memory or fabricate an entry inside it.\nStorage on Swarm is prepaid: a batch has a capacity and a duration and funds the nodes holding the chunks for as long as it lasts, and topping it up extends the memory's life.\nA feed written in the open is readable by anyone who knows the owner and the topic. For a private memory, Swarm's Access Control Trie encrypts content at chunk level and keeps a grantee list of public keys, each grantee's copy of the access key derived from and encrypted for their own public key. Revocation applies going forward, so a removed grantee keeps access to versions it could already read, which suits an audit trail.\nAn agent reaches all of this through the Model Context Protocol, an open standard from outside Swarm for letting a model call tools. The Swarm MCP server implements Swarm's side of it, exposing data, feeds and prepaid storage as tools a model can call, so an agent works with a memory without carrying any Swarm-specific code and decides for itself when to write an entry and when to read one. ACT is the one part not yet in a release: the tools for encrypting an entry and managing its grantee list are written and due with the version of the server that adopts the 2026-07-28 revision of the protocol.\nWhat Swarm does not do is decide what is worth remembering, compact a history that has grown long, or search it by meaning; those stay the agent's own work.",
      chips: ["Content addressing", "Feeds / Single Owner Chunks", "Postage stamps", "ACT"],
      figure: "FIG. 02 ref bae3…d629",
    },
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
    architecture: {
      text: "Swarm reaches metadata privacy by treating messaging as storage rather than delivery. One participant writes content, another reads it, and because nothing is ever sent to anyone there is no delivery event to observe. Every message is split into fixed-size chunks addressed by the hash of their contents; a chunk carrying an encrypted message is byte-for-byte indistinguishable from a chunk of a photo or a backup, with no envelope, header, or recipient field to read.\nPSS injects an encrypted \"Trojan chunk\" that routes into the recipient's neighbourhood and is picked up when their node next syncs, even if they were offline at the time. Each user keeps an append-only, signed outbox feed of encrypted entries; a PSS notification arriving over WebSocket tells the recipient's node to fetch the new entry, so delivery is near-instant. Receiving PSS takes a full node.",
      chips: ["Content addressing", "Feeds", "PSS / Trojan chunks", "Postage stamps"],
      figure: "FIG. 03 ref 0d43…cc4f",
    },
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
    architecture: {
      text: "Live video is already close to the right shape. HLS breaks a stream into short segments and a playlist listing them; the player fetches the playlist, then the segments, then the playlist again. Swarm only has to supply two things: somewhere for segments to live, and something that moves to point at the newest ones.\nEach segment is uploaded and gets an address derived from its own bytes, identical for everyone, so a popular segment is already spread across the network by the time the next viewer asks for it. The playlist lives in a Feed, a series of Single Owner Chunks at predictable addresses locatable from an Ethereum address and a topic. While the stream runs, the publisher appends a new playlist holding a sliding window of recent segments; when it stops, the last playlist written is the finished recording, at the address the live stream used. Live and archive are one artifact, and the difference is only whether the feed is still advancing. Segments are uploaded with erasure coding, which matters more for video than for a file download: a chunk that is merely slow stalls a player as effectively as one that is missing, and parity lets the segment complete without it. Postage stamps pay for every write, and topping up the batch is what keeps the recording reachable.\nPlayback has two honest answers today. Reading through a Bee node is ordinary HTTP and ordinary player behaviour, with nothing in the middle for anyone running their own node. Playing entirely inside a browser tab also works and has been measured against live mainnet content, where a WebAssembly bundle bootstraps an ephemeral light node that speaks the protocol as soon as the tab loads, but throughput is the constraint: roughly 2 to 7 seconds per 1.85 MB segment, so a low-bitrate stream keeps up and a high-bitrate one rebuffers. Latency has a floor either way, and it is the segment duration.",
      chips: ["Content addressing", "Single Owner Chunks", "Feeds", "Erasure coding", "Postage stamps"],
      figure: "FIG. 04 ref 3b7e…c12d",
    },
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
    architecture: {
      text: "A social network of this kind is a pipeline rather than a place, and it has three steps. Someone writes a post and puts it on Swarm. Someone makes others aware that it exists. Something picks it up and rebuilds a readable view of everything so far. Swarm supplies the storage for the first step and the publishing surface for the third; the second is where the only real design choice lives.\nA post is signed by a key its author holds and stored at an address derived from its own bytes, so authorship is checkable by anyone and nothing downstream can rewrite what somebody said. That invariant is why a bad aggregator is a recoverable problem. Profiles come free from the same primitive: a Single Owner Chunk address is determined by its owner and an identifier, so with the user as owner, any client can compute where that person's profile would be rather than look it up. A display name, bio and picture go to a feed the user owns, and other clients simply try the address. There is no directory to capture and no service that can decide a profile has stopped existing.\nBroadcasting is the choice. With GSOC or PSS there is a server node: the poster sends the reference as a Swarm message, and a designated node runs a sidecar holding a WebSocket subscription that receives it, validates it, and rebuilds the view. That listener has to be a full node, because light and ultra-light nodes cannot subscribe at all, and for GSOC the batch has to be mutable. The honest limit is what its absence costs: posts already published stay readable, and nothing new gets seen until it returns. One implementation puts it exactly right, and the second half matters as much as the first — the node \"is effectively the server, but it operates entirely within the Ethereum Swarm network — there is no traditional backend outside of it.\" With an on-chain event there is no server node: the poster passes the post's 32-byte reference to a contract whose whole body is one event, no content goes on chain, and ordering falls out of block number and position within the block. The benefit that matters is that anyone can run the same indexing code over the same public log and check the result locally.\nBoth routes converge on the same third step, and the difference is where it sits. Route one welds the rebuild to the privileged listener and there is one of it; route two leaves it free-standing, and there can be any number, all deriving the same state from the same inputs. Either way: fetch each post, verify its signature, replay in order, publish as a static site or a public database on a Swarm feed. The aggregator holds nothing of its own, so it is rebuildable and therefore replaceable. Griefing is assumed rather than discovered, so invalid entries are skipped, which makes filtering a property of whichever frontend a reader chooses. Removal, in the sense a platform means the word, does not exist here.",
      chips: ["Content addressing", "Single Owner Chunks", "Feeds", "GSOC", "PSS", "Postage stamps"],
      figure: "FIG. 05 ref 3f70…f0bc",
    },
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
    architecture: {
      text: "Split this space in two, because the halves are at completely different stages. Public reference data is done: Wikipedia and OpenStreetMap are both on Swarm and readable now, and they fit because each is made of a very large number of small files. Blockchain history is not done, and every hard problem here lives on that side.\nWhat is already solved, and proven by those live datasets: every file's address derives from its own bytes, so successive snapshots share every chunk that did not change and a republication costs roughly the size of the diff. A Mantaray manifest maps paths onto references so a directory tree resolves by URL path, which is what makes large collections practical since tar-based upload does not scale to millions of entries. Erasure coding adds parity so content reconstructs when chunks are slow, and a prepaid postage batch pays for every write. Topping up is open to anyone rather than the batch's creator alone, which is what lets the people who use a dataset fund it.\nWhat is not solved is specific. Content addressing answers \"give me these bytes\", while chain data is queried by block number, block hash and transaction hash; three manifest prefixes get you part of the way and past that you are designing a data structure. The numbers do not work yet: roughly 25 million blocks and 3.5 billion transactions is about 3.55 billion manifest entries, whose manifest chunks alone come to 300 to 500 GB, and at a realistic 100 to 500 chunks per second per node, emitting just those takes 80 to 400 days on one node. Past about ten million entries the in-memory approach is a dead end and the archive needs a different architecture. The two systems do not address content alike: Swarm chunks use a BMT hash and Ethereum's state trie uses keccak256, which storing files as opaque blobs sidesteps and putting trie nodes in chunks does not. Latency separates the cases, since bulk historical transfer tolerates network retrieval and block sync does not. Nothing makes storing this data anybody's job, because no natural incentive exists unless somebody funds it. And verification has to survive the trip, needing header-chain context and Merkle proofs against known headers, or the data is available without being trustworthy.",
      chips: ["Content addressing", "Mantaray manifests", "Feeds", "Single Owner Chunks", "Erasure coding", "Postage stamps"],
      figure: "FIG. 06 ref a2cd…ed7b",
    },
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
    architecture: {
      text: "The word identity hides three separate problems: authenticating a person to an app, controlling what an app may do on that person's behalf, and controlling what other people may read. A fourth thing has to exist underneath all three, which is somewhere the person's data lives that is not inside any app. Swarm's answers sit at different maturities, and saying which is which is most of the value here.\nThe premise is a personal store. On Swarm that is a postage batch plus the feeds and manifests written against it: prepaid space the person holds the keys to. It deserves a product-level name, because \"your postage batch\" is not a concept anybody should have to learn; called a drive, it lets an app ask to write into space the person owns, the way a desktop application writes into a folder. The related move is separating person from node. A Swarm node has one identity and a person is not a node, so identities become keys a person holds and personas become selectable — in practice an account switcher of the kind Google popularised, which is the interaction people already understand.\nAuthenticating to an app has a live implementation: a popup identity UI that derives an app-specific secret from the master identity through the browser's Storage Access API. What matters is where the isolation comes from — the browser's own storage partitioning between the identity origin and the app origin, rather than an application promising to behave, which is why the identity UI must be served from a genuinely separate origin. Safari runs download-only, since its tracking prevention blocks the upload path, and a connected identity with no batch and no subsidised gateway can read without writing, so both have to be checked. One drive across several devices is also implemented, and it is fiddlier than it looks: a batch is 65,536 buckets with a chunk's bucket set by the first sixteen bits of its own address, so each bucket's slots are split into two partitions, each with a reserved slot for its lock and write counter, and handoff between devices is ordered by commit and resumes at the exact published counter with fencing on release.\nSharing between people is shipped, as encryption at the chunk level where the presence of a key is the only thing separating private from public. A publisher grants access by grantees' wallet public keys, each grantee's key acting as a session key from which two more are derived by Diffie-Hellman, and a lookup table inside a manifest holds one encrypted access key per grantee, the list itself encrypted so only the publisher can read who has access. The essential caveat: the version history is timestamped and a grantee keeps access to the versions they were granted, so revocation stops what comes next and cannot retract what somebody could already read. Delegated permission between a person and an app is research — hard because immutable storage gives \"expired\" and \"revoked\" nowhere to live. The designed approach is a signed certificate plus a revocation feed, and it is unbuilt.",
      chips: ["Content addressing", "Single Owner Chunks", "Feeds", "Manifests", "ACT", "Postage stamps"],
      figure: "FIG. 07 ref ee77…c127",
    },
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
    architecture: {
      text: "A marketplace on Swarm is two things at once: a catalogue anyone can read without being admitted, and a body of evidence about sellers that nobody, the marketplace included, is able to edit. The first is ordinary. The second is what the design is really about.\nThe ordinary half is a manifest of content-addressed chunks whose root address is published to a feed signed by the seller's key, under a topic that is a constant of the protocol, so one address is enough to find a catalogue and be sure whose it is. Everything priced is encrypted with Swarm's Access Control Trie, which keeps a list of public keys allowed to decrypt, each grantee's copy of the access key derived for their own key alone. A completed purchase adds exactly one key to that list. The seller therefore never sends the data and cannot take it back afterwards, and because the list grows by exactly one entry per sale it doubles as a purchase count nobody can inflate.\nThe other half turns on a property of Swarm that is easy to walk past. A feed update is a Single Owner Chunk: its address and signature come from the owner's key, while the postage batch paying to store it is a separate thing that can belong to somebody else entirely. Bee accepts a chunk signed by one party under a stamp owned by another, and it will issue a stamp bound to one specific content address, which whoever holds it can attach to that exact chunk and nothing else. So the marketplace can pay to store a review before it is in any position to know what the review says. An address is all it is ever given.\nThat single separation lets three things sit with three different parties, none of them a gatekeeper:\n- Authorship stays with the reviewer, who signs the review with their own key. Neither seller nor marketplace can alter a word of it.\n- Publication also stays with the reviewer, who posts their own on-chain entry carrying the review's feed reference and content hash. The marketplace is never in the publication path.\n- Persistence is paid for by the marketplace, out of a postage batch it owns per seller. Issuance and dilution are owner-only, so the seller can neither mint from it nor cut its life short, while topping it up is open to anyone, which is what lets a reviewer keep the evidence alive if the marketplace stops, so long as somebody acts before the batch lapses.\nWhat earns the right to write one is the purchase itself. Payment is x402, which is not Swarm's: the buyer signs a typed message naming the item and the key that should receive the decryption grant, and what it pays to is not the seller's wallet but a small contract of the seller's own, which a later permissionless call splits between the seller and the marketplace. Only settlements into that contract are taxed, and only taxed settlements mint a valid Proof-of-Purchase. That is the enforcement, and it works by consent rather than policing: an off-market sale is entirely possible and dodges the cut, and it earns no review eligibility, no storage subsidy and no reputation. The rate is a revenue lever and a security budget in one number, because it is what an attacker pays per fabricated review that would still pass.\nA review then counts only if it clears two bars: anchored on chain, so it is real and discoverable, and proof-valid, so it deserves weight. Anyone can publish junk and self-fund its storage, so junk is dropped at reading time instead. Because the on-chain entries are a complete census of who reviewed whom, an index that quietly omits some can be caught doing it, which is what keeps an indexer a cache rather than an authority: eligibility, integrity, completeness and freshness all stay checkable against the chain and the feeds. What Swarm does not do is set prices, match buyers to sellers, rank anything or settle a dispute. And this is buying finished data. Paying another agent to do something needs a way to judge whether the work earned the money, which ERC-8183, Agentic Commerce, covers with an escrowed job and a single evaluator, at the research end of the roadmap.",
      chips: ["Content addressing", "Manifests", "Feeds / Single Owner Chunks", "ACT", "Postage stamps"],
      figure: "FIG. 08 ref aeee…7032",
    },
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
    architecture: {
      text: "The unit of this space is a record: a small typed object, written by one party, whose bytes have exactly one valid form, whose address is derived from those bytes, and which can be interrogated a field at a time without being opened.\nA provenance record is a hash commitment, so its serialization has to be canonical, and JSON is not. The same object can be written many ways, with key order and whitespace and number formatting all free, so hashing JSON directly produces a value that depends on who wrote it out. BeeSon is a JSON-compatible binary format that fixes this: key order follows the schema's own type-definition order and padding is deterministic, so the same data under the same schema always yields the same bytes and the same address. It also gives sensor data real types, integers and floats at several widths enforced on assignment rather than JSON's single number, and two of its types are Swarm addresses, so a record pointing at another Swarm object holds a typed reference instead of a string that happens to look like a hash.\nBeeSon pads everything onto 32-byte segments, the schema section padded as a whole so the data begins on a fresh segment and each value occupies whole segments of its own. That layout exists for one reason: a value at a known segment offset can be proved to belong to a chunk by a Binary Merkle Tree inclusion proof against that chunk's address, and the proof is small. The holder of a record can therefore show that one field has a particular value, checkable against the address the record was signed under, while the rest stays undisclosed. This is selective disclosure by proof rather than by encryption, with no keys to distribute and nothing to revoke.\nA container's type specification can be stored once and referenced by a 32-byte Swarm hash rather than repeated inside every record, so a record reduces to a header, a reference to its schema, and its data. Many records on a shared schema stop repeating field names and the proofs get cheaper, but the more useful consequence is governance: the schema becomes an addressable object, so which version of a format a record was written against is answerable by hash rather than by asking. Where several organisations have to agree on what a field means, that is the object they are agreeing on.\nRecords are anchored in Swarm feeds, each a sequence of Single Owner Chunks signed by an Ethereum keypair and identified by the owner's address with a topic derived from a name. Derive the topic from the batch identifier and a party's entries for that batch sit at an address that follows from public information, so a reader computes where to look without a registry. Entries append at the next index and earlier ones stay put, so the farm cannot append to the carrier's feed and the carrier cannot rewrite the farm's. A processing step where inputs stop existing and an output begins, several hundred kilos of fresh blueberries becoming a much smaller mass of dried product, is a record in the plant's own feed whose input fields are typed references to the batches it consumed. Lineage becomes a graph a reader walks backwards, and the mass balance is arithmetic anyone can redo. Storage is prepaid, and a batch bought immutable is what makes any of it unrewritable afterwards by anyone, its author included.\nWhat none of this proves is the load-bearing part. The stack establishes that a record has not changed since it was written, which key signed it, and, if a feed reference is written into a public chain, that it existed by a certain block. It establishes nothing about whether the record is true. A sensor can be miscalibrated, moved, or held next to a different pallet, and an identifier on a crate can be transferred to a crate that never went through the field in question. No storage format closes that gap. What this gives is that each account is fixed when made, attributable to a named key, answerable in pieces, and readable beside accounts from parties with different incentives. Contradictions become visible and consistency becomes a track record, neither of which is proof.\nOne caveat belongs in the open. BeeSon is published, MIT-licensed and working, and it is version 0.1.1 with its last commit in October 2022, a Fair Data Society library rather than part of Bee. It solves a problem this space genuinely has and nothing else in the ecosystem addresses, and anyone adopting it is adopting an early library that has been still for a while.",
      chips: ["Content addressing", "Feeds / Single Owner Chunks", "Postage stamps", "BeeSon", "BMT inclusion proofs"],
      figure: "FIG. 09 ref 8d7d…b177",
    },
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
    architecture: {
      text: "An index here is a set of entries keyed by exactly 32 bytes. One entry sits at each node of a trie, each node is one Swarm chunk, and the whole index comes down to a single 32-byte reference: the address of its root node. Everything below follows from those two facts.\nSwarm's own topology runs on proximity order, the position of the first bit at which two addresses differ, which is how the network decides which nodes are responsible for which chunks. A proximity order trie applies that measure to keys instead of node addresses. Bee already ships a different index, the manifest: a mantaray trie that branches on the next character of a path, which is what makes a website resolve on Swarm and what the access control grantee list is kept in. Paths suit names people type. Keys that are hashes spread evenly across the space, and a trie branching on the first differing bit stays shallow over them without any rebalancing step. In a local run over a thousand random keys, a lookup took about three chunk fetches on average, and opening the index cold cost one fetch, for the root.\nThe root reference does two jobs at once. It is what a Bee node is given to download the index, and it is what a contract stores as its commitment to the contents, and they are the same 32 bytes. Set that against the usual arrangement for proving membership of a large set on chain: a Merkle root in the contract, and the proofs served as a JSON file from the project's web host, so the contract is permanent while the ability to claim against it lasts exactly as long as somebody keeps paying for the bucket. When the commitment and the retrieval address coincide, anybody can fetch the index, rebuild any proof in it, and act on the contract without asking the party that published it.\nThe node layout is what makes those proofs cheap: 32 bytes of key, then a 256-bit map of which forks are present, then the fork references at 32 bytes each, then the entry count under each fork, then the value. Everything lands on a 32-byte boundary because that is the segment size of the Binary Merkle Tree over a chunk. A proof shows that a given fork reference sits at a given segment of a chunk with a given address, and that the matching bit is set in the map. Chain one per level from the root down to the entry and the result is a fork path proof, which a Solidity verifier walks, reverting on the first link that does not hold. A contract holding 32 bytes can act on the contents of an index it has never stored and could not afford to store.\nEditing is cheap because nothing is overwritten. Content addressing means an edit rewrites only the nodes whose bytes changed, and every untouched node keeps the address it had and is shared with the previous version. In a local run over a thousand entries, adding one wrote two new chunks, and updates and deletes of existing keys averaged under two. Postage covers the new chunks only. Old roots go on resolving, so every version of the index stays an address rather than a backup, and writing the current root into a feed gives the index a stable name whose update history is its version log.\nWhat it answers is narrower than the word database suggests, and one half of it does not work yet. Exact lookup is solid: across local runs from two to a thousand random keys, every key inserted was found. Iteration is not. Iterate walks a subtree in ascending XOR distance from a target key, so a walk from the all-zero key comes out in ascending key order, which is the scan any query layer would be built on. What it actually returns is a partial answer, with no error raised: each node's traversal begins one proximity order past the node's own cursor, so the subtree hanging at that position is never entered, and where keys are spread evenly across the space that is roughly half of them. Local runs returned 485 entries out of 1000 and 31 out of 64, and every skipped key was still retrievable by Find, so the entries are there and the walk is at fault. The library's own iteration test packs small integers into the leading bytes, a key shape under which the skipped position is always empty, which is why it passes. Until that traversal is fixed this is a key-value store with proofs rather than something to query. Beyond it there are no joins and no ordering by value, and the library proves that a key is present while proving one absent, which is what would catch an index that had left something out, is not implemented. One further property belongs in the open: insertion policy is a parameter, and the mode the key-value store ships with promotes a newly written entry toward the root, which is why edits are as cheap as they are and why the root depends on the order things went in. The same two hundred keys inserted forwards and backwards produced two different roots in a local run, both answering every lookup correctly. A design needing two parties to build the same set independently and land on the same address needs a mode that fixes the shape from the keys alone, and that mode is open work.",
      chips: [
        "Content addressing",
        "Chunks / BMT proofs",
        "Feeds / Single Owner Chunks",
        "Postage stamps",
        "Manifests",
        "Proximity Order Trie",
      ],
      figure: "FIG. 10 ref 309f…1914",
    },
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
    architecture: {
      text: "This space stands on the proximity order trie of space 10, and it is written forward rather than from working code. Two things are being assumed, and they are different sizes. The library's subtree walk begins one proximity order past each node's own cursor, so it never enters the fork sitting at that position; with keys spread evenly across the space it returns roughly half of any scan and reports no error. Everything below assumes that walk visits every entry, which is an off-by-one in one function that nothing in the stored format depends on. Separately, and more substantially, none of the proof work described here exists: absence proofs, count proofs, secondary indexes and the planner are design. What is genuinely shipped is the part carrying the weight, which is that the node format already stores what these proofs would need, in the places a proof can reach.\nEvery node serializes, beside its fork references, a four-byte entry count for each fork: how many entries hang in the subtree at that proximity order. This is what lets the index report its size from one lookup instead of a traversal, and in local runs the figure stayed exact through a thousand inserts, a hundred deletes and repeated updates of existing keys. Those counts sit inside the 32-byte-aligned region of the node, which is to say inside the part of the chunk a Binary Merkle Tree proof can address. Four bytes is smaller than a segment, so a proof would cover a segment carrying up to eight counts and the verifier would read the four it wants. Nobody has written that proof, and the bytes it needs are already there, in the right place, under the right hash.\nAbsence is the same machinery pointed the other way. To show that a key is not in the index, walk the path a lookup walks and stop where the lookup stops: at a node whose fork bitmap has the bit cleared at the proximity order that key requires. The bitmap is bytes 32 to 64 of the node, a whole segment of its own, so proving its contents against the chunk address is a single BMT proof. POTProofVerifier.sol already does this in the negative, since one of its revert conditions is that a fork is not set in the parent's bitvector. The contract knows how to read the bit; what is missing is a caller treating a cleared bit as the thing being proved rather than as an error.\nPut the two together and a query over a subtree returns three things: the entries, a proof of the count at that subtree's root, and a path proof for each entry. Whoever asked checks every proof, counts what arrived, and compares. Entries left out make the two numbers disagree, and there is nowhere to hide the discrepancy, because the count came out of the same chunk as the fork reference the walk followed to get there. What stays possible is refusing to answer, which is a visible act in a way that an answer with nothing to say about its own shortness is not.\nAbove that sits ordinary secondary-index design, with a trie per queryable field keyed on the hash of field and value together and posting lists as entries, so a conjunction of predicates is an intersection of posting lists whose every input is named by hash. What is not ordinary is the planner. A planner chooses an execution order from estimates of how many rows each predicate will match, and conventionally those estimates come from sampled histograms, approximate by construction and stale between refreshes; a planner that guesses badly is the usual cause of a query taking a thousand times longer than it should. Here the number of entries under any branch is stored, exact, readable in a single chunk fetch and provable by the same machinery as the entries, so an execution order can be justified rather than asserted, and somebody checking the work can confirm the plan was consistent with the statistics it claims to have used. Whether it was the best plan available is a separate question that no proof answers. Because every input and intermediate is named by hash, the plan is itself a small graph of references with an address, which can be published, cached and cited, and re-running it against the same roots gives anybody the same answer.\nReads happen against a root, and a root is a version, so a query spanning several indexes pins one root each and has a consistent snapshot without further machinery. Writing runs the other way: the mutable index hands its current root to any number of readers and to one writer at a time, which makes a single party's indexes safe and says nothing about two parties writing the same index at once, so anyone needing that brings their own coordination or entry types that merge. And the limits are worth stating plainly. Ranking and relevance are judgements that sit above anything a proof can settle, full text needs tokenisation before any of this applies, and each step is a chunk fetch across a network rather than a page read from a local disk, so a plan that would be free in Postgres is a sequence of round trips here.",
      chips: ["Content addressing", "Chunks / BMT proofs", "Feeds / Single Owner Chunks", "Postage stamps", "Proximity Order Trie"],
      figure: "FIG. 11 ref d65e…c38f",
    },
  },
];
