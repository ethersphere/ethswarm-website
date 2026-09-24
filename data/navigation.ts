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
      { name: "Events", description: "Bee there: upcoming events", href: "/events", planned: true },
    ],
  },
  {
    label: "Access",
    description: "Foundation-built ways into Swarm",
    items: [
      { name: "Desktop App", description: "Upload and manage your files with ease", href: "/desktop" },
      { name: "Beeport", description: "Use Swarm without running a node", href: "/beeport" },
      {
        name: "Swarm Gateway",
        description: "Share files on Swarm from your browser",
        href: "https://gateway.ethswarm.org/",
        external: true,
      },
    ],
  },
  {
    label: "Build",
    description: "Tools, funding, and research",
    items: [
      { name: "Developer Hub", description: "Build with Swarm's open-source stack", href: "/developer-hub" },
      { name: "Roadmap", description: "See what's ahead for Swarm", href: "/roadmap", planned: true },
      { name: "Release Catalog", description: "Full release history", href: "/release-catalog" },
      { name: "Research Hub", description: "Explore the ideas powering change", href: "/research-hub", planned: true },
      { name: "Grants & Funding", description: "What gets funded, and the bar to clear", href: "/grants", planned: true },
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
    items: [
      { name: "Blog", description: "News and updates from the ecosystem", href: "https://blog.ethswarm.org/", external: true },
      { name: "Docs", description: "Official Swarm documentation", href: "https://docs.ethswarm.org/", external: true },
      { name: "Papers", description: "Swarm's formalized research output", href: "/papers", planned: true },
      { name: "Media Archive", description: "Browse our videos, articles, and publications", href: "/media-archive", planned: true },
    ],
  },
];
