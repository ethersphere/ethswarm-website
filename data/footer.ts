/* Footer content. Wording from the Figma footer component; links from the current site. */

export const mission =
  "Swarm provides censorship resistant storage and communication infrastructure for a sovereign digital society.";

export const foundationLinks = [
  { name: "About the Foundation", href: "/foundation" },
  { name: "Jobs", href: "/jobs" },
];

export type SocialName = "Discord" | "Twitter/X" | "LinkedIn" | "Reddit" | "YouTube";

export const community: { name: SocialName; href: string }[] = [
  { name: "Discord", href: "https://discord.ethswarm.org" },
  { name: "Twitter/X", href: "https://x.com/ethswarm" },
  // TODO: confirm the LinkedIn URL — the current site does not link LinkedIn.
  { name: "LinkedIn", href: "https://www.linkedin.com/company/swarm-foundation/" },
  { name: "Reddit", href: "https://www.reddit.com/r/ethswarm/" },
  { name: "YouTube", href: "https://www.youtube.com/@ethswarm" },
];

export const privacyHref = "/privacy";

/* Mautic newsletter form — the same form the current site posts to. */
export const newsletter = {
  action: "https://mautic.ethswarm.org/index.php/form/submit?formId=4",
  formId: "4",
  formName: "websitenewslettersubscription",
};
