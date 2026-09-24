/* Blog categories in the order of the "Swarm News" wireframe tabs (中文 dropped, 24 Sep). */
export const CATEGORIES = [
  { name: "Development updates", slug: "development-updates" },
  { name: "Ecosystem", slug: "ecosystem" },
  { name: "Events", slug: "events" },
  { name: "Grants", slug: "grants" },
  { name: "Tutorials", slug: "tutorials" },
] as const;

export type CategoryName = (typeof CATEGORIES)[number]["name"];

export type PostSummary = {
  title: string;
  /** ISO date-time. */
  date: string;
  excerpt: string;
  banner: string | null;
  categories: CategoryName[];
  /** /blog/<year>/<slug>/ */
  path: string;
};

export type TocEntry = { id: string; text: string; level: 2 | 3 };

export type Post = PostSummary & { html: string; description: string; toc: TocEntry[]; related: PostSummary[] };

export function categorySlug(name: CategoryName): string {
  return CATEGORIES.find((c) => c.name === name)!.slug;
}
