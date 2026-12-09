+++
banner = "/uploads/devupdate-november-2026.webp"
images = [ "/uploads/devupdate-november-2026.webp" ]
categories = [ "Development updates" ]
date = 2026-12-07T00:00:00.000Z
description = "November took Swarm to Devcon 8 in Mumbai. Bee 2.8.4 was prepared for release with more reliable uploads and the first step for PubSub."
title = "Monthly Development Update – November 2026"
+++

November took Swarm to Devcon 8 in Mumbai. Bee 2.8.4 was prepared for release with more reliable uploads and the first step for PubSub. Research centered on Homecoming and predictable pricing, Core SDK reached v2.0.0, and ethswarm.org and the docs got a new look. Here's the full rundown.

### [Bee Track](https://github.com/ethersphere/bee)

* [Bee 2.8.4 pre-release notice](/blog/2026/bee-2-8-4-release/) (2 Dec): security fixes, more reliable uploads, more efficient downloads and the first step for PubSub. Release scheduled for 14 Dec
* Uploads are more reliable: a chunk only counts as uploaded once a node in its neighborhood confirms it, and uploads were about 16% cheaper in mainnet tests
* Downloads go to the closest reachable peer; in a mainnet test this halved the number of peer requests
* PubSub: apps will be able to exchange real-time messages through broker full nodes
* Full nodes using reserve-capacity-doubling can keep playing the redistribution game while their reserve grows
* A new `node-mode` setting picks full, light, ultra-light or bootnode
* Next: ship 2.8.4, add PubSub to bee-js, and start the “Bee diet” to slim Bee down to what operators need

### Research Track

* Homecoming was the most intensely researched topic in November, and it yielded important insights. A multi-chain mirroring concept, ‘Postman,’ was discussed as a way to lower the purchase barrier. A deep dive (SWIP-90) followed, proposing a simplified ‘Ledger’ approach to reward distribution and comparing the zkVM and pure SNARK approaches with a fishermen design, as well as the existing redistribution game. The November community call included a high-level animation illustrating the comparisons and results.
* On tokenomics, the urgent search for consensus on the approaches to predictable pricing led to a close examination of ‘stable’ versus ‘fixed’ pricing and the possible mechanisms behind each. A big move is coming in 2027 to make storage on Swarm a significantly simpler and more attractive offering.
* Devcon took up much of the early part of the month: explaining Swarm, with talks and meetings centered on the ‘full-stack decentralized’ claim. As noted, Swarm held a ‘conference in the conference,’ and the research team presented on multiple topics, including the question of how Swarm could support a truly decentralized database. Supply chain was a major topic. Music distribution was big too, with artists presenting a problem statement on stage that validated the research direction inspired by the Subcult project.
* A partnership with Arkiv came into view, with Arkiv as the indexing complement to Swarm’s storage; possible joint projects are now being explored. This pairing has proven a favorite among hackathon participants, as confirmed once again at ETHGlobal, which followed right after Devcon.
* A service for storing Ethereum state and blocks on Swarm was accelerated by contracting the perfect developer for it: Ethereum OG Dirk Jäckel, the maker of Myotis, which enables trustless Ethereum on a phone.
* The programming prodigy behind Omnipin, Pavel Losev, was tasked with researching a Swarm website builder. We welcome these two great additions to Swarm research!
* Process hardening covered vulnerability discussions, the publication flow, social engineering attacks and physical devices, and progressed to messaging, rules and a hardware concept.
* The prospect of cryptographic keys being broken by AI was assessed, with a special focus on ACT, and made part of the ambitious set of goals being articulated for 2027; as was an initiative for immediate durability improvements to bolster Swarm’s guarantees.
* The 2027 goals are taking shape around accessibility, traction and durability: the business goals are being defined and translated into technical tasks, the 2027 roadmap and assignments.
* An integration testnet was budgeted to improve protocol testing. It will enable us to observe a live network over an extended period, using specially instrumented versions of Bee.
* Mutability as it effectively exists in Swarm was discussed from both the usage and the technical side. It constitutes a tangible advantage for Swarm users, but will be elevated from an organic happenstance to a systemically embraced feature.
* Work on Swarm Studio was picked up again, with the aim of arriving at an execution plan and kicking off in December. Two-week, heavily AI-boosted sprints will show us the new possibilities and limits of what is doable with LLMs today, giving us a basis for our 2027 AI strategy.

### JS Track

#### Apps

##### [Core SDK](https://github.com/ethersphere/core-sdk)

Released versions v1.0.0 and v2.0.0.

* Breaking: Improved the interfaces of MantarayNode and ChunkSplitter to handle erasure coding with a better developer API.
* Significantly improved the performance of several hot-path primitives: hashing, chunking, and stamping.
* Added an option to enable chunk integrity checks for ChunkJoiner.
* We are currently working on the documentation website for Core SDK.

##### [PubSub](https://github.com/ethersphere/pubsub-js)

Bee v2.8.4 introduces PubSub, which will be supported in two different ways in the JS ecosystem:

* Bee-JS will mirror the Bee API for using PubSub over WebSocket.
* We will provide a [native](https://github.com/ethersphere/pubsub-js) implementation of the PubSub protocol using low-level libp2p primitives such as multiaddress, noise and yamux, for connecting directly to broker nodes without a local Bee node.

### DevRel

#### Website and docs

* [ethswarm.org](/) has a new look. The blog now lives on the main site, the [Events](/events/) page shows the next event along with recordings of past streams, and the [Release Catalog](/release-catalog/) lists releases across the Swarm repositories.
* [docs.ethswarm.org](https://docs.ethswarm.org/) has adopted the same design, so the website and the documentation now look and read as one.

#### Content

* [Swarm at Devcon 8: Putting Decentralized Infrastructure to Work](/blog/2026/swarm-at-devcon-8-putting-decentralized-infrastructure-to-work/)
* [Bee Version 2.8.4 Pre-release Notice](/blog/2026/bee-2-8-4-release/)
* [Security incident of November 9, 2026: bee-js 13.3.0 and Swarm Desktop 0.56.2](/blog/2026/bee-js-13-3-0-swarm-desktop-0-56-2-incident/)
* [Swarm Community Call, 26 November – Recap](/blog/2026/swarm-community-call-26-november-recap/)
* [Monthly Development Update – October 2026](/blog/2026/monthly-development-update-october-2026/)
* [State of the Network: October 2026](/blog/2026/swarm-state-of-the-network-october-2026/)

### Events

##### **Swarm Community Call – 26 November**

[The November Swarm Community Call](https://streamoverswarm.eth.limo/#/watch/video/49f3d50b597ba68e3fbca7d0fb21cb5563d1324b/867f3c63-a9ef-4e4f-9cee-1aa8b9e5d621) covered the upcoming Bee release, with improvements to upload reliability, and introduced the Bee Diet initiative aimed at streamlining the client. Swarm’s newly appointed CTO, Henning Diedrich, outlined research priorities around accessibility, durability, and interactivity, and shared insights into the technical feasibility of Swarm’s Homecoming to Ethereum. The team also addressed the November 9 security incident and reflected on Swarm’s presence at Devcon 8.

Alaska returned to the SCC with a live demo of Subcult, showcasing how the app combines music discovery and curation with decentralized publishing, storage payments through Stripe, and independent radio broadcasting over Swarm.

You are welcome to watch the full event [recording here](https://streamoverswarm.eth.limo/#/watch/video/49f3d50b597ba68e3fbca7d0fb21cb5563d1324b/867f3c63-a9ef-4e4f-9cee-1aa8b9e5d621).

### Upcoming events

##### **Swarm Solstice Event – 21 December**

Instead of our regular December Swarm Community Call, join us on **Monday, 21 December**, for our annual online **[Swarm Solstice event](/events/#next)**. There’s much to show for the year behind us, but perhaps even more to talk about for the year ahead. Catch up on the developments and milestones of 2026, get a glimpse of Swarm’s plans and priorities for 2027, and celebrate with us!

##### **Swarm Community Call – returns in January!**

The next Swarm Community Call will take place on **Thursday, 28 January**, as usual on the last Thursday of the month, at 17:00 CET – [broadcast on the Swarm Foundation’s X, YouTube and the Swarm network itself](https://streamoverswarm.eth.limo/).

### People & Culture team

If you are interested in joining the team and believe you have outstanding skills, visit our careers page [https://www.ethswarm.org/jobs](/jobs/) or simply drop us a message at talent@ethswarm.org!
