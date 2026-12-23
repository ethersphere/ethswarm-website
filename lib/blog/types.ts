/* Blog categories in the order of the "Swarm News" wireframe tabs (中文 dropped, 24 Sep). */
export const CATEGORIES = [
  { name: "Development updates", slug: "development-updates" },
  { name: "Ecosystem", slug: "ecosystem" },
  { name: "Events", slug: "events" },
  { name: "Grants", slug: "grants" },
  { name: "Tutorials", slug: "tutorials" },
] as const;

export type CategoryName = (typeof CATEGORIES)[number]["name"];

/*
 * The three recurring series, recognised by their titles. `label` is what remains of the
 * title once the series name is taken off ("August 2026", "27 August"). `note` says
 * whether a list of the series carries each post's one-line summary: State of the Network
 * is the same report with new figures, so its row is the month and nothing else.
 */
export const SERIES = [
  {
    key: "state",
    name: "State of the network",
    kind: "Report",
    match: /^(?:Swarm\s+)?State of the Network\s*[:–—-]\s*/i,
    note: false,
    about: "The month’s rewards, participation and node distribution.",
    more: "All reports",
    earlier: "Earlier reports",
  },
  {
    key: "development",
    name: "Development update",
    kind: "Monthly",
    match: /^(?:Monthly\s+)?Development Update\s*[:–—-]\s*/i,
    note: true,
    about: "What moved across the protocol, research, tooling and the ecosystem.",
    more: "All updates",
    earlier: "Earlier updates",
  },
  {
    key: "call",
    name: "Community call",
    kind: "Recap",
    match: /^(?:Swarm\s+)?Community Call,?\s*/i,
    note: true,
    about: "The monthly call, written up — what shipped, what was shown, what was asked.",
    more: "All recaps",
    earlier: "Earlier recaps",
  },
] as const;

export type SeriesKey = (typeof SERIES)[number]["key"];

export type PostSummary = {
  title: string;
  /** ISO date-time. */
  date: string;
  excerpt: string;
  /** The written one-liner for the series rows (content/blog-notes.json), when there is one. */
  note: string | null;
  banner: string | null;
  /** False when the post sets `banner_on_post = false`: the banner is a title card, kept for cards and link previews only. */
  bannerOnPost: boolean;
  categories: CategoryName[];
  /** /blog/<year>/<slug>/ */
  path: string;
  /** Set when the post belongs to one of the recurring series. */
  series: { key: SeriesKey; label: string } | null;
};

export type TocEntry = { id: string; text: string; level: 2 | 3 };

/** `html` is the body in parts: a dot band sits between two parts (see lib/blog/load.ts). */
/** A line of links under the masthead description, e.g. where to watch an event's recording (front matter `watch_label`, `watch`). */
export type WatchLinks = { label: string; links: { label: string; href: string }[] };

export type Post = PostSummary & { html: string[]; description: string; watch: WatchLinks | null; toc: TocEntry[]; related: PostSummary[] };

export function categorySlug(name: CategoryName): string {
  return CATEGORIES.find((c) => c.name === name)!.slug;
}
