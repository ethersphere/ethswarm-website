+++
slug = "bee-2-8-5-release"
banner = "/uploads/bee-v2-8-5-released.webp"
images = [ "/uploads/bee-v2-8-5-released.webp" ]
categories = [ "Development updates" ]
date = 2026-12-17T00:00:00.000Z
description = "Bee v2.8.5 is a hotfix for an issue in v2.8.4 that could cause uploads to stall. Node operators and developers should upgrade as soon as possible."
references_and_footnotes = [ ]
title = "Bee Version 2.8.5 Hotfix Release"
_template = "post"
+++

*Bee v2.8.5 is a hotfix for an issue in v2.8.4 that could cause uploads to stall.
Node operators and developers should upgrade as soon as possible.*

{{< admonition warning >}}
**Upgrade to v2.8.5 now.**

- **Running v2.8.4?** Move to v2.8.5.
- **Still on v2.8.3 or earlier?** Skip v2.8.4 and upgrade straight to v2.8.5.
{{< /admonition >}}

## What Is Fixed

Changes in v2.8.4 to how uploaded chunks are passed between nodes could send the same chunk around in a loop and stall the upload.
Nodes on v2.8.5 break these loops.
The issue does not corrupt any data.

As a hotfix, v2.8.5 did not follow the usual release schedule: it was rolled out first, without advance notice.

## Upgrading

**From v2.8.4**, there are no breaking changes and nothing to reconfigure.

**From v2.8.3 or earlier**, read the [v2.8.4 announcement](/blog/2026/bee-2-8-4-release/) first, as v2.8.5 includes everything in it: security fixes, some API behavior changes, and a setting to add if your node connects to others over private addresses.
Staked full nodes must also be upgraded before the redistribution game moves to a new contract, expected on **January 5th, 2027**.

## Full Changelog

See the [Bee v2.8.5 release notes](https://github.com/ethersphere/bee/releases/tag/v2.8.5) on GitHub.

## Need Help?

If you have questions about upgrading, join the [#node-operators](https://discord.gg/qs7QBKxrR4) channel on the Swarm Discord.

---

*Bee v2.8.5 was released on **December 16th, 2026**.
Upgrade as soon as you can.*
