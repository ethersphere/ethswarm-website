+++
slug = "swarm-community-call-29-october-recap"
banner = "/uploads/scc-recap-october-2026.webp"
images = [ "/uploads/scc-recap-october-2026.webp" ]
categories = [ "Events" ]
date = 2026-11-02T00:00:00.000Z
description = "October's Swarm Community Call brought together several developments that show how Swarm is moving beyond infrastructure into applications people can actually use."
title = "Swarm Community Call, 29 October – Recap"
+++

[October's Swarm Community Call](https://streamoverswarm.eth.limo/) brought together several developments that show how Swarm is moving beyond infrastructure into applications people can actually use. Bee 2.8.3 arrived with improvements to storage incentives and network synchronization. Datafund demonstrated how Swarm can provide verifiable records of AI agent memory. And Freedom Browser demonstrated a new approach to livestreaming: broadcasting directly from a mobile phone to Swarm, without a conventional streaming server or gateway in between.

With Devcon 8 just days away, the call also offered a preview of Swarm's presence across the conference, where much of this technology will be demonstrated, tested, and put into the hands of developers and visitors.

## **Bee 2.8.3: Faster Sampling, Better Synchronization**

Released on 15 October, **[Bee 2.8.3](/blog/2026/bee-2-8-3-release/)** brought another round of security, protocol, and performance improvements ahead of Devcon.

One of the more substantial improvements concerns the **storage incentives sampling process**, where several months of optimization have significantly reduced the time required to complete sampling. The team has also introduced protocol changes to help synchronization converge faster when nodes change their storage radius.

Alongside these improvements, developers have been building better testing and observability tools to measure network behavior, particularly synchronization performance and radius changes. These tools should make it easier to identify bottlenecks and evaluate whether protocol changes deliver the intended improvements.

The next development cycle will continue to focus on security audits, synchronization, and simplifying the Bee codebase by removing unnecessary dependencies and moving parts. Several improvements are already awaiting review.

## **Community Talk I: Datafund Giving AI Memory a Verifiable History**

The October call included a special presentation from Gregor Žavcer, director of Datafund, on the ongoing Data Provenance Fellowship and its application to AI agents.

The underlying question is becoming increasingly important: **if an AI agent learns from its memory, how can we know whether that memory has been altered?**

As agents become more autonomous, the information they retain between tasks increasingly determines what they know and how they behave. That memory can also be manipulated, or rewritten. An agent's account of what it has done is therefore not necessarily a reliable record of what actually happened.

Datafund demonstrated an upcoming version of **PLUR.ai**, its open-source AI memory project, with the Provenance Toolkit integrated. The system **maintains a hash-chained history of agent memory and creates verifiable references on Swarm**. If the recorded history is altered without following the expected process, verification can reveal where its integrity was broken.

The demonstration also made an important distinction between **proving that a record existed and proving what caused an AI output**. A valid provenance record can establish the integrity of a recorded history and show what information was available in an agent's context. It cannot, by itself, establish why a model produced a particular answer.

This is where provenance becomes more useful than a vague promise of trustworthy AI: it provides evidence that can be independently checked, while making clear what that evidence does and does not prove.

Gregor also emphasized that the provenance functionality is optional and designed with local control in mind. The demonstrated version was a preview, with its public release expected in November.

Beyond plur.ai, the Data Provenance Fellowship is intended to make these capabilities reusable across applications, including AI memory systems, datasets, and other forms of machine-readable knowledge. The invitation to developers was straightforward: integrate provenance into applications so their records can be verified rather than merely trusted.

## **Community Talk II: Livestreaming Directly from a Phone with Freedom Browser**

The second Community Talk brought a live demonstration from Meinhard Benn, showing **how a mobile phone can stream video directly to Swarm without a conventional streaming server**.

The application, called **AntStream**, grew out of an experiment: could a phone handle the encoding, bandwidth, and network interaction required to publish a livestream to Swarm by itself?

The answer, at least in the working prototype, was yes.

Meinhard opened AntStream on his phone, selected a video resolution, and started broadcasting. The application encoded the video locally and uploaded it directly to Swarm through an embedded Ant node. On the receiving end, a web player running inside [Freedom Browser](https://freedombrowser.eth.limo/) retrieved the stream through the browser's own Swarm node, without relying on a gateway.

The demonstration ran over a mobile data connection. Playback showed some delay, but the video arrived and continued playing.

Underneath this apparently simple interaction is a different way of handling live media. Rather than maintaining a continuous connection to a central streaming server, the video is divided into short segments, which are then stored as Swarm chunks. A Swarm Feed is updated as new segments become available, allowing the player to retrieve them in sequence.

This also produces an interesting consequence: **the livestream becomes its own archive**. The same segments used to deliver the broadcast remain available as the recording once the stream ends. **Publishing and archiving are not separate processes**.

The application also demonstrated Swarm's payment mechanisms operating in the background, with small payments made to peers for prioritized uploads.

AntStream is still in development. Its interface contains technical diagnostics that would eventually be hidden from ordinary users, and broader scalability remains to be tested. Meinhard was explicit that neither AntStream nor Freedom Browser is being presented as a finished mainstream product. Rather, they demonstrate what becomes possible when applications and browsers have direct access to a decentralized network.

That distinction matters. Freedom Browser provides capabilities that conventional browsers do not yet expose, allowing developers to build and test experiences without waiting for mainstream browser support.

Meinhard will also be presenting Freedom Browser at Devcon, including a workshop on building and publishing websites directly through the browser, with an integrated AI assistant under development.

## **In Focus: Swarm Across Devcon 8**

With Devcon 8 approaching, Mina and Migle presented a program that will take Swarm well beyond a conventional conference booth.

The **[Swarm Impact Hub](https://luma.com/vjc0doq1)** will be open throughout Devcon, offering a place to meet the team, discuss integrations, explore applications, and test [what can already be built on the network](https://devcon8-impact-hub.swarm-devrel.eth.limo/). Visitors will also be able to try a multiplayer game running on Swarm.

Swarm contributors will participate in several Community hubs, including Devcon India Hub, the Agentic Hub, the Privacy Hub, and the Resilient Networking Hub. Sessions will cover decentralized infrastructure, agent memory, AI reputation, streaming, and practical application development.

A particular focus will be [5 November's decentralized media program at the Resilient Networking Hub](https://luma.com/v1djcp68). The day will bring together technical presentations, workshops, and discussions on publishing, streaming, music, and the infrastructure required to distribute media without depending on a single platform. The program itself will also be livestreamed over Swarm.

Elsewhere, the conference will feature talks by Swarm contributors on topics ranging from data availability for smart contracts to decentralized video streaming.

Several projects will put the technology into less conventional settings:

**Swarm News** will deliver reports from Devcon over Swarm, giving those unable to attend a way to follow selected developments throughout the week.

**[Decentralized livecoding](https://livecoding.eth.limo/)** is coming to the Music Stage, building on the Plural Monolith experiment introduced during Berlin Blockchain Week. A fork of the Strudel livecoding environment runs on Swarm, alongside a shared soundbank to which anyone can contribute samples. Those sounds can then become part of a live musical composition.

And in the Gaming Zone, **Manifesto Roulette** will invite visitors to spin a wheel, encounter competing ideological positions, and leave their own arguments or counterarguments. The manifestos and responses are delivered using Swarm, connecting a physical installation with decentralized infrastructure.

The week will begin even before Devcon, at the [Web3Privacy Now Cypherpunk Congress](https://congress.web3privacy.info/), where Swarm will be used to livestream the event and featured in a collaborative art installation.

Taken together, these activities are intended to do more than explain the protocol. They put Swarm into situations where people can publish, watch, play, create, and interact with it.

The next Swarm Community Call is scheduled for [26 November](https://streamoverswarm.eth.limo/), 17.00 CET, as usual.

Until then, follow Swarm's Devcon coverage and livestreams, or join the conversation on [Discord](https://discord.com/channels/799027393297514537/966664551628161064).
