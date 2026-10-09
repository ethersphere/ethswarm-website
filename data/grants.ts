/*
 * Grants & Funding page content, from the Figma frame "grants — dark pass" (7558:2097).
 * Lists shown in more than one section of the page are written once here.
 */

export const DISCORD_INVITE = "https://discord.gg/wdghaQsGq5";

/** "Current focus": in the at-a-glance card and again under "What gets funded". */
export const currentFocus = [
  { name: "Blobs on Swarm", text: "Blob viewers, cross-chain blobs, search over blobs" },
  { name: "Data availability", text: "Insurance groups, fee comparison tooling, sequencer integrations" },
  { name: "Polygon / cross-chain", text: "Scalable, interoperable dApp solutions across chains" },
  { name: "Web3 social networking", text: "Messaging mailbox, social dApps with private identity" },
];

export const alwaysNeeded = [
  { name: "Streaming & media", text: "Censorship-resistant audio, video, and live broadcast, with no CDN and no central server" },
  { name: "AI agent memory & economy", text: "Persistent memory and payments for autonomous agents" },
  { name: "Data provenance & data marketplace", text: "Sensitive data where consent is enforced by cryptography" },
  { name: "Open knowledge & public data commons", text: "Public data that persists without an institution paying to keep it alive" },
];

/** `from`/`to` in USD place each tier's bar on the funding scale. */
export const tiers = [
  {
    name: "Starter Microgrant",
    range: "500 - 2,000 USD",
    from: 500,
    to: 2000,
    glance: { name: "Starter Microgrants", range: "$500 - $2000", text: "Simple Swarm Integrations & POCs" },
    text: "For projects focused on simple Swarm storage integrations or proof-of-concept work. The right entry point to test an idea, demonstrate feasibility, or build a working prototype before committing to a larger scope.",
    requires: ["No prior grants required.", "Simple integration or POC scope.", "First-time applicants welcome."],
  },
  {
    name: "Builder Grant",
    range: "2,000 - 5,000 USD",
    from: 2000,
    to: 5000,
    glance: { name: "Builder Grants", range: "$2000 - $5000", text: "Functional prototypes with a dev roadmap" },
    text: "For projects with a functional prototype and clearly defined development steps. You've already built something — this grant helps you take it further with a concrete roadmap and deliverables.",
    requires: ["Working prototype required.", "Defined development roadmap.", "Clear scope and milestones."],
  },
  {
    name: "Booster Grant",
    range: "Up to 10,000 USD",
    from: 5000,
    to: 10000,
    glance: { name: "Booster Grants", range: "Up to $10000", text: "Endorsed, high-impact projects" },
    text: "Reserved for exceptional projects with significant potential to advance the Swarm ecosystem. Typically for builders who have already demonstrated impact through prior grants, community recognition, or shipped work.",
    requires: ["Demonstrated ecosystem impact.", "High-potential project with clear value proposition."],
  },
];

export const SCALE_MAX = 10000;
/** Marks on the funding scale, in USD. */
export const scaleMarks = [
  { at: 0, label: "0" },
  { at: 2000, label: "2,000" },
  { at: 5000, label: "5,000" },
  { at: 10000, label: "10,000 USD" },
];

export const steps = [
  {
    title: "Do your homework",
    text: "Understand the Swarm ecosystem and where your work fits. Read the docs, explore what's already been built, and identify the gap your project addresses. A proposal that shows ecosystem awareness stands out.",
  },
  {
    title: "Bring something solid",
    text: "Prepare a proposal with substance and a defined scope. A demo, a repo, or a clearly reasoned sketch — something that shows you've thought it through. Vague ideas without grounding rarely progress.",
  },
  {
    title: "Look for signal and fit",
    text: "Share your idea in community channels — Discord is the right place — and refine it with input from contributors and core team members. Community traction before a formal submission is a strong signal.",
  },
  {
    title: "Submit once aligned",
    text: "Once there's alignment with the community and your proposal is sharp, apply through the official grant form. Submissions that arrive cold without prior community discussion are unlikely to get approved.",
  },
];

export const supportIncludes = [
  { name: "Technical access", text: "Core contributors are reachable in public Discord channels." },
  { name: "Ecosystem visibility", text: "Funded projects are featured in Community Calls, the blog, and the Collaborations page." },
  { name: "Low process overhead", text: "Once a grant is aligned, it moves quickly." },
];

export const fellowshipCovers = [
  "A decentralized protocol addressing a concrete problem — communication, personal data management, supply chain, or similar",
  "Tooling for developers building on Swarm",
  "Tools or applications for end users",
  "Technical infrastructure that supports the broader Swarm network",
];

/** No `href`: the destination is not decided yet, so the row is plain text (#11). */
export const otherWays: { name: string; text: string; href?: string; destination?: string }[] = [
  {
    name: "Bounties",
    href: "/events",
    destination: "Events",
    text: "Scoped tasks with defined rewards, announced at conferences and community events and awarded in person. A way to contribute and build a track record without a full grant proposal.",
  },
  {
    name: "Become an ambassador",
    text: "If you're already advocating for decentralized infrastructure in your community, the ambassador program gives you resources and recognition to do it more effectively.",
  },
  {
    name: "Join the conversation on Discord",
    href: DISCORD_INVITE,
    text: "The community is where most funded projects begin — long before a formal application. Share your idea, get feedback, and find out if there's appetite for what you're building.",
  },
];
