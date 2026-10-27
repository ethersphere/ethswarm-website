/*
 * Main menu. Labels and one-line descriptions are from the Figma sticker sheet
 * ("Navigation and chrome"). Slugs for new pages are provisional.
 *
 * `planned: true` marks pages outside the launch set: they are listed so the menu
 * shape matches the design, but render as plain text until the page exists.
 */

export type NavItem = {
  name: string;
  description: string;
  href: string;
  external?: boolean;
  planned?: boolean;
};

export type NavGroup = {
  label: string;
  description: string;
  /** A group with an href and no items is a direct link (Access, Run a Node). */
  href?: string;
  items?: NavItem[];
};

export const navigation: NavGroup[] = [
  {
    label: "Explore",
    description: "The ideas and people behind Swarm",
    items: [
      { name: "Vision", description: "Cypherpunk principles for an open web", href: "/vision" },
      { name: "Inside Swarm", description: "See how Swarm works under the hood", href: "/inside-swarm" },
      { name: "Tokenomics", description: "What BZZ is and how to use it", href: "/tokenomics" },
      { name: "Collaborations", description: "Meet the projects shaping the network", href: "/collaborations" },
      { name: "Events", description: "Bee there: upcoming events", href: "/events" },
    ],
  },
  {
    label: "Access",
    description: "Foundation-built ways into Swarm",
    // A page, not a group (Andrea, #43, 24 Oct): Gateway, Beeport and Swarm Desktop are part of
    // the merged Access page (#28), so the dropdown that predates it is gone.
    href: "/access",
  },
  {
    label: "Build",
    description: "Tools, funding, and research",
    // "Build open" variant: Roadmap dropped, Research Hub moved to the Reading Room. Release Catalog
    // under Developer Hub, the developer's own tools first; Grants closes the group (Andrea, #75).
    items: [
      { name: "Developer Hub", description: "Build with Swarm's open-source stack", href: "/developer-hub" },
      { name: "Release Catalog", description: "Full release history", href: "/release-catalog" },
      { name: "Grants", description: "What gets funded, and the bar to clear", href: "/grants" },
    ],
  },
  {
    label: "Run a Node",
    description: "Contribute storage, earn BZZ",
    href: "/run-a-node",
  },
  {
    label: "Reading Room",
    description: "News, docs, papers, and media",
    // "Reading Room open" variant, with Docs back at every width (Andrea, #44, 24 Oct: the sitemap
    // puts it here; it had only been in the strip, which is gone at 390). Media Archive dropped.
    // Research Hub left out until its page exists (Gasper, 22 Oct; see plannedPages). Blog first, the
    // one that changes week to week; Docs and Papers are reference (Andrea, #75).
    items: [
      { name: "Blog", description: "News and updates from the ecosystem", href: "/blog" },
      { name: "Docs", description: "Official Swarm documentation", href: "https://docs.ethswarm.org/", external: true },
      { name: "Papers", description: "Swarm's formalized research output", href: "/papers" },
    ],
  },
];

/**
 * Pages drawn in the frames but not built, and not in the menu yet (Gasper, 22 Oct). Content
 * files may still name them (a "Where to go next" card, the page's own entry); a card that
 * points at one is shown as plain text, not a link, until the page exists.
 */
export const plannedPages = ["/research-hub"];
