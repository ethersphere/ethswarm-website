+++
slug = "swarm-community-call-26-november-recap"
banner = "/uploads/scc-recap-november-2026.webp"
images = [ "/uploads/scc-recap-november-2026.webp" ]
categories = [ "Events" ]
date = 2026-11-30T00:00:00.000Z
description = "The November Swarm Community Call offered a look at both the immediate and longer-term technical developments at Swarm."
title = "Swarm Community Call, 26 November – Recap"
+++

[The November Swarm Community Call](https://streamoverswarm.eth.limo/#/watch/video/49f3d50b597ba68e3fbca7d0fb21cb5563d1324b/867f3c63-a9ef-4e4f-9cee-1aa8b9e5d621) offered a look at both the immediate and longer-term technical developments at Swarm. With a new Bee release planned for December, an initiative to streamline the Bee client was introduced, while Henning Diedrich, Swarm's newly appointed CTO, outlined research priorities and shared insights into the technical considerations behind Swarm's Homecoming to Ethereum. We also looked back at Devcon 8 in Mumbai, and welcomed back Alaska, who demonstrated how Subcult is bringing music discovery, curation, publishing, and broadcasting together.

## **Bee: More Reliable Uploads and a Leaner Client**

**The next Bee release** (scheduled for the first half of December, exact date TBA) will bring a series of protocol improvements, including changes to routing, security improvements, and smaller API refinements.

One of the most notable improvements concerns upload reliability, particularly when uploading large files. Initial results are encouraging, although the team is still evaluating potential trade-offs and testing edge cases. AI-assisted development is also enabling the team to run more extensive simulations than was previously practical.

Looking further ahead, Elad introduced an initiative internally referred to as the **Bee diet**. Over the years, the Bee client has accumulated functionality that goes well beyond what node operators need. The aim is to reduce this complexity, gradually moving towards an RPC-based architecture and allowing more application-level functionality to be developed independently of Bee.

This would open up possibilities for lighter clients, alternative libraries, proxies, and applications interacting with Swarm directly from the browser. Moving more of the application logic towards the edges of the network could also reduce the need to trust the node through which an application accesses Swarm.

The transition is intended to take place in stages, starting in 2027, without disrupting existing integrations. Developers relying on the current REST API should be able to continue using the same functionality, even if some of it eventually lives outside the Bee codebase.

## **A Note on the November 9 Security Incident**

Henning addressed the recent security incident involving two malicious releases published through Swarm Foundation's official release channels: bee-js 13.3.0 and Swarm Desktop 0.56.2.

He reiterated that anyone who installed the affected bee-js version or ran the affected Swarm Desktop release should treat the computer and its Swarm node key as compromised. At the time of the call, **the Foundation had received no reports of actual losses or stolen wallets.** Internal security processes have since been revised.

Affected users should consult the [full incident report and remediation instructions](/blog/2026/bee-js-13-3-0-swarm-desktop-0-56-2-incident/). The version currently installed on a computer is not sufficient to establish whether it was previously exposed to the malicious software.

## **Research: Accessibility, Durability, and Interactivity**

In his first SCC appearance as Swarm's newly appointed CTO, Henning Diedrich outlined three areas of technical development that will shape Swarm going into 2027.

- **Accessibility:** Making Swarm easier to use, starting with **simplifying the process of purchasing storage batches and making storage costs more predictable**. For developers building applications on Swarm, understanding what the infrastructure will cost is essential to designing viable business models.
- **Durability:** Improving the protocol's ability to **maintain data availability under adverse network conditions**, drawing on observations of past disruptions to identify where stronger guarantees are needed.
- **Interactivity:** Developing Swarm further as a decentralized server, capable of supporting the kinds of interactive applications for which developers would traditionally rent a cloud server.

An important part of the latter is **PubSub**, which allows applications to receive updates as they happen rather than repeatedly requesting them. At Devcon, this functionality was demonstrated through a multiplayer game in which changes to the game state were pushed to participating clients.

Research into database-like functionality is another piece of the puzzle. Earlier work with proximity order trees demonstrated how developers could work with mutable key-value data structures on top of Swarm's immutable storage model.

Henning also touched on the establishment of **Swarm Studio**, an internal initiative focused on making productive use of AI in development. While AI offers considerable advantages in areas such as code analysis, simulation, and implementation, the team remains committed to human review of all code before release.

The call also offered **a glimpse into the research behind Swarm's closer integration with Ethereum.**

Henning presented an internal analysis of 16 possible approaches to settling the redistribution game — the mechanism through which payments for storage are distributed to node operators.

Moving settlement directly to Ethereum introduces a different set of economic constraints. Simply paying every participating node its share every day would require too many on-chain transactions. The research therefore examines alternative settlement mechanisms, including ledger-based approaches, zero-knowledge virtual machines (zkVMs), and purpose-built zero-knowledge circuits.

The analysis considers not only current Ethereum gas prices but also potential changes following Glamsterdam, the frequency of settlement, the size of Swarm's storage reward pot, and the implications of introducing computation at the edge of the network in the future.

The encouraging conclusion: **moving settlement directly to Ethereum appears technically and economically feasible under the conditions examined.** The precise mechanism remains a subject of research.

More on Swarm's technical direction and upcoming milestones will be revealed at the December Solstice event.

## **In Focus: Swarm at Devcon 8**

Back from Mumbai, the team reflected on a week spent not only talking about decentralized infrastructure but putting it to work.

The Ethereum Cypherpunk Congress, organized by Web3Privacy Now, provided one of the most substantial demonstrations of decentralized video streaming to date. Solar Punk successfully delivered 8 hours and 13 minutes of live video, simultaneously distributed and archived over Swarm. Meanwhile, Swarm News ran a separate livestream from the venue, exercising the same network infrastructure in parallel.

At Devcon itself, Decentralized Media Day brought together developers, researchers, artists, and ecosystem projects to explore independent publishing, streaming, music distribution, and browser-based access to decentralized networks. Freedom Browser demonstrated live broadcasting to Swarm while the session itself was being streamed over Swarm.

Manifesto Roulette, decentralized livecoding, and the multiplayer game at the Impact Hub offered other ways for visitors to interact with the technology, often without needing to understand the infrastructure running in the background.

An encouraging development came also after Devcon, at the **ETHGlobal hackathon** in Mumbai, where Arkiv ran two bounties involving Swarm. Of the 623 projects, 62 described using Swarm in their project submissions, with around 45 reporting a working Swarm integration.

Beyond the technical demonstrations, the team highlighted the interest shown by local students and developers, many of whom were encountering decentralized infrastructure beyond DeFi for the first time.

Recordings, interviews, and further highlights from Mumbai will continue to be published through Swarm's channels.

## **Community Talk: Subcult Goes Live**

Five months after first introducing Subcult at the June SCC, Alaska returned with a live demonstration of the considerably developed application, recently premiered at Devcon 8.

Subcult sets out to rethink how people discover music, find scenes, and connect with artists, putting discovery and curation at the center of a different economic model for music.

The demo showed how artists, curators, and collectives can establish their own spaces, publish music, and provide context through the relationships between artists, scenes, and communities. Subcult currently combines content from existing music services, including Bandcamp and SoundCloud, with the option to publish music also directly to Swarm.

Particularly interesting is the way Subcult connects music purchases with the cost of keeping music available. When a listener purchases a Swarm-hosted track, part of the payment can cover its storage costs, with the remainder going to the artist. Artists can also purchase additional Swarm storage directly through Stripe, without having to navigate token exchanges themselves. The payment structures are still being refined.

### **From Music Discovery to Independent Radio**

Alaska also demonstrated a standalone, battery-powered Raspberry Pi running custom firmware, capable of broadcasting audio directly to Swarm.

Within moments of starting the broadcast, a new live radio stream appeared in Subcult. Once the broadcast ended, its recording appeared in the application's interface, illustrating another useful property of streaming over Swarm: the content is stored as it is broadcast.

The setup is intended to give music collectives, independent radio stations, and venues a relatively simple way to establish their own broadcasting presence.

Two live broadcasts from Barcelona were planned for the evening of the call, putting the setup to work outside the demo environment.

Subcult remains in an experimental phase, with users and curators being onboarded gradually. Those interested in exploring the application or contributing to its growing music community can sign up at [subcult.fm](https://subcult.fm/).

## **What's Next: Swarm Solstice**

There will be no regular Swarm Community Call in December. Instead, join us on **21 December** for our annual online **[Swarm Solstice event](https://streamoverswarm.eth.limo/)**.

We'll look back at the developments, milestones, and ecosystem projects that shaped 2026, and share a glimpse of Swarm's priorities and plans for 2027.

See you at the Solstice!
