/*
 * Vision page content, from the Figma frame "vision — dark pass" (7649:10215, #17). The
 * stories under "Possibility spaces" are shared (data/possibility.ts). Six media slots are
 * empty in the frame and say what belongs in them (`media`); "Historical roadmap" is
 * switched off and not part of this build. Destinations from Andrea's link inventory (#20); the manifesto PDF is not here yet.
 */

export type Action = { label: string; href?: string };

export const hero = {
  label: "The Swarm vision",
  title: "The web should serve the people",
  text: "A decentralized storage and communication network built on the conviction that data belongs to those who create it — not to the platforms that host it.",
};

export const inherited = {
  label: "Why decentralization matters",
  title: "The web we inherited",
  rows: [
    {
      text: [
        "The web began as a network owned by no one. Its strength came from openness: anyone could publish, connect, or build on what others had shared.",
        "Over time, the scale of participation outgrew the infrastructure that sustained it. Hosting, indexing, and communication required servers, and servers required funding.",
        "Gradually, most of the world’s data came to live on infrastructure owned by a few large providers. What was once distributed became centralized.",
      ],
      media: "a graphic: scaling, centralized data silos",
    },
    {
      text: [
        "Social media amplified the effect. Platforms could now collect personal data, then learned they could monetize it. Every interaction added to their insight into user behavior, preferences, and relationships. Surveillance grew as a by-product of business models that treated data as currency.",
        "The same logic shaped the attention economy. Algorithms began to promote content that kept users engaged, but not necessarily informed. Advertising replaced service as the true source of revenue, turning the user from participant into product.",
      ],
      media: "a GIF: surveillance and manipulation, the loss of autonomy",
    },
    {
      text: [
        "Meanwhile, the imbalance widened. Millions of independent creators produced value that accumulated at the top. The infrastructure that was designed for openness now rewards concentration, leaving the system both dependent and fragile.",
      ],
      quote: "This is the web we have inherited: efficient, but captive; powerful, but easily distorted by those who own its foundations.",
      after: [
        "The challenge is no longer access, but autonomy. The question of how to rebuild what was lost, without repeating the same mistakes, is what inspired Swarm’s inception.",
      ],
      media: "a graphic: users produce value, platforms capture profit",
    },
  ],
};

export const commons = {
  label: "The collective mind of the internet",
  title: "The commons exists, but it sits behind walls",
  text: [
    "Every interaction online leaves a trace: a comment, a review, a contribution to a shared codebase. Together, this data forms the collective memory of the internet: knowledge produced by millions of people acting, often unknowingly, in collaboration.",
    "Over time, this collective information has become one of the most valuable resources in the world. It underpins research, innovation, and culture itself. Yet most of it lives on servers owned by private companies. The commons exists, but it sits behind the walls of platforms that claim to host it.",
    "In this arrangement, value flows upward once again. The work of the many becomes the property of the few. The public parts of our activity stay visible, but the metadata—who connects, when, and how—is stored, analyzed, and monetized in private. The result is an internet that depends on the users while acting against its interests.",
    "Peer-to-peer networks like Swarm change where data lives and who decides its fate. They make it possible for collective information to remain collectively owned—accessible, verifiable, and free from the custodianship of central authorities.",
    "Building on this model means more than decentralizing storage. It means creating infrastructure worthy of the trust we place in it, one that protects what humanity knows together while keeping ownership where it belongs: with the people who created it.",
  ],
};

export const sovereign = {
  label: "Towards a sovereign web",
  title: "Architecture that follows the logic of nature",
  text: "Most attempts to fix the web have focused on policy. Swarm's answer is architecture: many small parts cooperating to form an organic, balanced, and resilient whole.\n\nInstead of centralized control, Swarm’s values are baked into protocols. Instead of accounts, it offers access. Every node, user, and application helps sustain a shared fabric in which data lives under the stewardship of its creators, not the custody of platforms.",
  media: "a video",
};

export const principles = {
  label: "Design principles for a lasting infrastructure",
  title: "Built for a horizon beyond market cycles",
  text: "The web has become the foundation of daily life. The systems that carry its data must endure beyond market cycles, institutions, or political pressure. Swarm was designed with that horizon in mind — a base layer built to remain stable, scalable, secure, and self-sustaining.",
  cards: [
    {
      title: "Stable",
      text: "Resilient to change in participation or politics. The network adapts when nodes come and go.",
      action: { label: "See a file split", href: "/inside-swarm/#how-data-moves-in-the-network" } as Action,
    },
    {
      title: "Scalable",
      text: "Designed to scale without losing reliability. Performance improves through distribution.",
      action: { label: "Go inside Swarm", href: "/inside-swarm/" } as Action,
    },
    {
      title: "Secure",
      text: "Protected against attacks and capture. Fault tolerance is built into every layer.",
      action: { label: "Privacy, on your terms", href: "/inside-swarm/#privacy-by-design" } as Action,
    },
    {
      title: "Self-sustaining",
      text: "Continuity depends on aligned participation, not on any company or external funding.",
      action: { label: "How it pays for itself", href: "/inside-swarm/#incentive-design" } as Action,
    },
  ],
};

export const possibility = {
  label: "Possibility spaces — Vision",
  title: "Whoever controls the pipes, controls the information",
  text: "Each story here reads three ways: imagine it, understand it, build it. This page leads with imagining it: what changes for people when the infrastructure does.",
};

export const manifesto = {
  label: "Manifesto",
  title: "The principles behind the project",
  text: [
    "The question of how to rebuild what was lost — without repeating the same mistakes — is what inspired Swarm's inception. Our manifesto lays out the reasoning in full.",
    "It is a document about infrastructure, but also about values. About who gets to decide what information survives, who can access it, and on whose terms.",
  ],
  action: { label: "Read the manifesto" } as Action,
};
