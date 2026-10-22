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
  /** A group with an href and no items is a direct link (Run a Node). */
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
    // Names and order of the dark menu's "Access open" variant (nav / dark 7390:913, 20 Oct).
    items: [
      {
        name: "Gateway",
        description: "Share files on Swarm from your browser",
        href: "https://gateway.ethswarm.org/",
        external: true,
      },
      // Access is one page (#28): Beeport and Swarm Desktop open its two sections.
      { name: "Beeport", description: "Use Swarm without running a node", href: "/access/#indirect-access" },
      { name: "Swarm Desktop", description: "Upload and manage your files with ease", href: "/access/#direct-access" },
    ],
  },
  {
    label: "Build",
    description: "Tools, funding, and research",
    // "Build open" variant: Roadmap dropped, Research Hub moved to the Reading Room.
    items: [
      { name: "Developer Hub", description: "Build with Swarm's open-source stack", href: "/developer-hub" },
      { name: "Grants", description: "What gets funded, and the bar to clear", href: "/grants" },
      { name: "Release Catalog", description: "Full release history", href: "/release-catalog" },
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
    // "Reading Room open" variant: Docs and Media Archive dropped (Docs stays in the strip).
    // Research Hub left out until its page exists (Gasper, 22 Oct; see plannedPages).
    items: [
      { name: "Papers", description: "Swarm's formalized research output", href: "/papers" },
      { name: "Blog", description: "News and updates from the ecosystem", href: "/blog" },
    ],
  },
];

/**
 * Pages drawn in the frames but not built, and not in the menu yet (Gasper, 22 Oct). Content
 * files may still name them (a "Where to go next" card, the page's own entry); a card that
 * points at one is shown as plain text, not a link, until the page exists.
 */
export const plannedPages = ["/research-hub"];
