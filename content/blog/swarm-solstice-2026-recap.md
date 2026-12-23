+++
slug = "swarm-solstice-2026-a-network-at-work-and-a-homecoming"
banner = "/uploads/solstice-2026.webp"
images = [ "/uploads/solstice-2026.webp" ]
categories = [ "Events" ]
date = 2026-12-23T00:00:00.000Z
description = "From portable identity, independent client implementations and real-time communication to decentralised media, AI infrastructure and collaborative applications, Swarm Solstice brought together much of what took shape over the past year. It also marked the announcement of a significant undertaking for 2027: Swarm is coming home to Ethereum."
watch_label = "Watch the full Swarm Solstice 2026 recording:"
watch = [
  { label = "Stream over Swarm", href = "https://streamoverswarm.eth.limo/#/watch/video/49f3d50b597ba68e3fbca7d0fb21cb5563d1324b/61412101-f36e-456c-9b6f-b10607d6cc55" },
  { label = "X", href = "https://x.com/i/broadcasts/2zkYQLJgkQJpZb" },
  { label = "YouTube", href = "https://youtube.com/live/zXC7iCaoYBc" },
]
title = "Swarm Solstice 2026: A network at work, and a Homecoming"
+++

*From portable identity, independent client implementations and real-time communication to decentralised media, AI infrastructure and collaborative applications, Swarm Solstice brought together much of what took shape over the past year. It also marked the announcement of a significant undertaking for 2027: Swarm is coming home to Ethereum.*

There is a difference between demonstrating that something is technologically possible and providing infrastructure that people can confidently build upon. Much of Swarm's development in 2026 was concerned with narrowing that gap.

Opening this year's Solstice, Swarm Foundation COO Sándor Nagy reflected on precisely this distinction. Rather than describing what we had built over the past year, he asked: what had we made possible for others?

The presentations that followed offered quite a few answers.

## **Swarm, reintroduced**

Solstice marked the official launch of the new [Swarm website](https://swarm.eth.limo/), and with it a more developed articulation of what Swarm is: a decentralised server.

*Everything a server does, without a single off-switch.*

The website reflects the expanding scope of the technology, going beyond storage to explore communication, data independence and application infrastructure.

A particularly interesting addition is the eleven Possibility Spaces, each explored from three perspectives: vision, architecture and development. Some describe applications already taking shape on Swarm; others are invitations to build.

Alongside these, the new Developer Hub, Release Catalogue, Reading Room and dedicated resources for node operators provide more practical entry points into the network and its ecosystem.

The website itself is [hosted on Swarm](https://swarm.eth.limo/), with a conventional Web2 version available at [ethswarm.org](https://ethswarm.org).

## **Development in perspective**

Several developments presented at Solstice address dependencies that have traditionally made decentralised applications more difficult to build and use.

### **Swarm ID: separating identity from infrastructure**

Kelly from Swarm Foundation and Attila from Snaha revisited one of the more consequential developments of the year: [Swarm ID](https://github.com/snaha/swarm-id).

While Swarm has always enabled data to exist independently of individual service providers, user identity and storage were previously coupled to the node used to access the network.

Swarm ID removes that coupling. Users can hold their own identity, bring their data and storage across compatible applications and devices, and determine which applications have permission to access it.

For developers, this abstracts away much of the complexity of identity and storage management. More interestingly, it opens up the possibility of applications sharing user-authorised data rather than operating as isolated environments.

### **PubSub: bringing Swarm into real time**

Storage and communication are two distinct requirements of most applications. With the introduction of PubSub into Bee, Swarm is expanding its capabilities on the latter front.

Henning Diedrich, Swarm Foundation's CTO, explained how the publish–subscribe mechanism allows applications to receive updates as events occur, rather than repeatedly checking whether new information is available.

Combining persistent storage with real-time notifications provides another fundamental building block for collaborative editing, livestreaming, messaging, multiplayer environments and communication between AI agents.

The first implementation is now available in Bee, with further work planned around broker discovery, network topology and message history.

### **One network, more ways in**

Considerable progress was also made in diversifying how Swarm can be accessed.

**Weeb-3** brings direct access to Swarm into the browser. Its availability as a JavaScript package enables developers to integrate this capability into their own frontend applications.

**Vertex**, an independent Swarm client written in Rust by mfw78, introduces a different approach to client architecture, portability and resource efficiency. Its underlying modular Rust library, **Nectar**, makes Swarm's core building blocks available independently of the node itself.

**Hoverfly**, demonstrated by Pavel, showed how a web application can embed a Swarm client and upload files directly to the network without a conventional backend handling the upload.

These developments contribute to a more diverse and accessible network while reducing the infrastructure that application developers need to operate themselves.

### **Nook: your own corner of the web**

What started as a prototype during the Swarm Accelerator Hack Week has since developed into a functional desktop application.

Gašper demonstrated how [Nook](https://nook-drive.eth.limo/) brings several of Swarm's building blocks together in a familiar interface, allowing users to create storage drives, share files, exchange encrypted messages and publish websites.

The ambition is to make independence in one's digital life feel natural rather than something that comes at the expense of convenience.

### **Beeport v2 officially released**

A little over a year after the introduction of [Beeport](https://beeport.eth.limo/), Solstice marked the official release of its second version.

The most significant changes are largely invisible from the user interface. Beeport v2 introduces self-custodial storage, giving users control over their postage stamps and the signing of their data chunks.

As Mark demonstrated, much of the familiar experience remains intact, but the intermediary services previously required for storage management have been removed. In other words, Beeport v2 retains the convenience of its predecessor while bringing the service itself considerably closer to Swarm's underlying principles of decentralisation and self-custody.

![Swarm Solstice, Act II: Development in perspective](/uploads/solstice-2026-card-1.png)

## **A network at work**

Perhaps the most telling part of this year's Solstice was the diversity of applications being developed on Swarm, many of them addressing problems well beyond the traditional boundaries of Web3.

### **Decentralised live media**

Solar Punk's work on [videostreaming](https://streamoverswarm.eth.limo/) progressed considerably throughout 2026, from improvements in latency, picture quality and reliability to the successful broadcasting of the Ethereum Cypherpunk Congress in Mumbai — more than eight hours of continuous live video over Swarm.

Looking ahead, the team is exploring PubSub to improve streaming performance, alongside tools for monetisation, access control and portable identities for creators and viewers.

Solstice itself was also streamed over Swarm.

### **Freedom Browser**

Fresh from closing its [first investment round](/blog/2026/do-we-need-a-browser-to-adopt-freedom/), Freedom Browser’s Meinhard demonstrated the progress [Freedom](https://freedom.baby/) has made towards bringing direct access to decentralised infrastructure into an everyday browser.

Meinhard showed us gateway-free browsing, integrated AI tooling and developments towards the upcoming 1.0 release and mobile applications.

The conversation also revisited Ant, the team's Swarm implementation used in its experimental mobile streaming applications. Demonstrated during Devcon in Mumbai, it allows broadcasters to stream directly from their phones over Swarm.

### **Infrastructure for an agent economy**

Solar Punk's András and Andrei presented a set of complementary [building blocks for autonomous AI agents](https://bzz.link/bzz/0827504f5010ba2bb8a1f2ac906291dfd2926966665879bc5c137291adc15487/).

From the Swarm MCP server, which enables agents to store and retrieve their own data, to agent identity and reputation using ERC-8004, encrypted data exchange, access control and x402 payments, the work explores how agents could interact and transact independently of individual AI platforms.

A reference implementation of an [AI data marketplace](https://bzz.link/bzz/0827504f5010ba2bb8a1f2ac906291dfd2926966665879bc5c137291adc15487/) demonstrates how these components can work together. The next steps extend beyond data exchange towards agents commissioning work, offering services and collaborating on tasks.

### **AI memory and data provenance**

Gregor from PLUR.ai and Datafund approached AI from another perspective: who owns the knowledge accumulated through working with AI, and how can we establish the integrity of its records?

[PLUR.ai](https://plur.ai/) provides an open-source, portable memory layer for AI agents. Through the work undertaken within [Swarm's Data Provenance Fellowship](https://datafund.io/blog/datafund-is-a-swarm-fellowship-recipient-verifying-data-with-web3/), the team is also developing an open-source toolkit that makes it possible to independently verify records of agent memory.

The provenance toolkit, which uses Swarm to preserve cryptographic evidence, remains in testing.

As Gregor put it, if an agent can rewrite its own record, what remains is the agent's story rather than a reliable record of its activities.

### **Collaborative editing with Remix**

Bálint Ujvari from Solar Punk and Rob Stupay from Remix presented the [integration of decentralised collaborative editing](https://remix-ide.readthedocs.io/en/latest/swarm-collab.html) into the Ethereum development environment.

The solution enables developers to work together in real time, with changes synchronised through Swarm rather than a central collaboration server.

Developed as a reusable component, the technology also opens up possibilities for other collaborative applications beyond Remix itself.

### **Fair Food Data: traceability on public infrastructure**

More than 7,000 individually identifiable bags of freeze-dried fruit distributed during Devcon in Mumbai demonstrated a rather different application of Swarm.

Each product carried a QR code connecting it to its own digital record. Different participants in the supply chain can sign and contribute information, with Ethereum anchoring cryptographic fingerprints and Swarm storing the records themselves.

Antonio reported nearly 15,000 reads of these records over thirteen days, without a failed retrieval.

The interesting proposition is that independent businesses can contribute to shared, verifiable records without any one of them — including [Fair Food Data](https://fairfooddata.org/) — having to operate the central database.

### **Subcult: independent music distribution**

[Subcult](https://app.subcult.fm/) continues to develop tools for independent artists and underground music communities, combining decentralised distribution, live broadcasting and direct relationships between artists and their audiences.

Alaska demonstrated the concept of a Music Object: a publication bringing together music, associated content, artist identity, interaction and purchasing mechanisms, with purchases helping finance the persistence of the underlying data.

Rather than simply offering an alternative destination for music, the ambition is to allow artists to publish independently and make their work discoverable across the web.

### **MetaProvide: preserving knowledge**

The ecosystem overview concluded with [MetaProvide](https://metaprovide.org/) and a look at the work undertaken in Dharamshala, India, where conversations with archivists explored the ethical and practical dimensions of preserving cultural knowledge across generations.

A documentary about the undertaking is currently in production.

The segment also highlighted MetaProvide's [Hive](https://metaprovide.org/hive/), a tool for migrating content from IPFS to Swarm.

![Swarm Solstice, Act III: A network at work](/uploads/solstice-2026-card-2.png)

## **The next chapter: Homecoming**

**Conceived within Ethereum, grown and matured on Gnosis, Swarm is coming home.**

The principal announcement of this year's Solstice was delivered by Henning Diedrich: in summer 2027, Swarm intends to bring its main smart contract functions, including its postage batch contracts, to Ethereum mainnet.

Gnosis Chain has carried Swarm's contracts since the network went live, providing the environment in which Swarm could establish its economy and mature into the network it is today. Without that step, launching Swarm would not have been possible. Our gratitude goes to the Gnosis team and its wider community for the years in good company.

The rationale for returning to Ethereum is practical rather than nostalgic.

Bringing BZZ and the postage contracts into the same execution environment as Ethereum applications introduces native composability. Ethereum smart contracts will be able to directly purchase, top up and verify the funding of Swarm postage batches, making storage financing a programmable component of application logic.

An application could, for instance, finance the persistence of its users' data without necessarily taking custody of that data itself.

Homecoming also removes the need for Ethereum-native applications to arrange storage payments through a separate chain, simplifying an important aspect of building with Swarm.

The precise architecture and migration process are being developed. Existing postage batches are intended to migrate without loss, and no action is currently required from users or node operators. Further details, including the treatment of staking and existing token arrangements, will be communicated well ahead of the migration.

Swarm returns to the ecosystem from which it originally emerged with considerably more to offer than it had when it started.

## **Making Swarm increasingly practical in 2027**

Beyond Homecoming, the conversation between Henning and Callum outlined several priorities for the coming year.

**Developer experience.** Direct engagement with people building on Swarm will increasingly inform engineering decisions, with particular attention to simplifying development and deployment.

**Price predictability.** Work at the protocol level will focus on reducing uncertainty around storage costs while accounting for the implications for node operators and the wider network economy.

**Storage subscriptions.** A complementary product-level approach aims to give developers a straightforward way to purchase storage, understand what they are getting and incorporate the expenditure into their budgets.

**Network reliability.** Continued improvements to the stability and dependability of the infrastructure remain essential as more applications begin to rely on it.

**Cryptographic resilience.** Preparing for developments in quantum computing and AI-assisted cryptographic attacks is becoming an increasingly important consideration for infrastructure designed to preserve data over long periods.

**AI-focused engineering.** Alongside developing infrastructure for AI applications, Swarm is exploring how AI-assisted engineering can inform its own development practices.

The common objective is to give developers fewer unknowns to contend with when building applications they intend to operate over many years.

![Swarm Solstice, Act IV: The next chapter](/uploads/solstice-2026-card-3.png)

## **Until the next Solstice**

If there was a recurring theme throughout this year's event, it was the gradual removal of dependencies.

Dependencies between identity and infrastructure, between applications and central servers, between creators and distribution platforms, and, with Homecoming, between Ethereum applications and a separate environment for financing their storage.

Each of these developments contributes to making digital independence a more practical proposition.

There is much work ahead. But perhaps the most encouraging thing about this year's Solstice was how much of the story could be told through the work of people building with Swarm, rather than through Swarm's technology alone.

To everyone who contributed to that work throughout 2026, thank you.

Let's proceed together apace.

**Watch the full Swarm Solstice 2026 recording:** [Stream over Swarm](https://streamoverswarm.eth.limo/#/watch/video/49f3d50b597ba68e3fbca7d0fb21cb5563d1324b/61412101-f36e-456c-9b6f-b10607d6cc55), [X](https://x.com/i/broadcasts/2zkYQLJgkQJpZb), [YouTube](https://youtube.com/live/zXC7iCaoYBc)
