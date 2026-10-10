import Link from "@/components/Link";
import { CATEGORIES } from "@/lib/blog/types";
import { cn } from "@/utils/cn";

/* "Filters" (7595:735): All and one per category. The current one is ink on paper, inverted. */
export function Filters({ active }: { active: string | null }) {
  const filters = [{ name: "All", href: "/blog/", slug: null as string | null }, ...CATEGORIES.map((c) => ({ name: c.name, href: `/blog/${c.slug}/`, slug: c.slug as string | null }))];
  return (
    <nav aria-label="Blog categories">
      <ul className="flex flex-wrap gap-2">
        {filters.map((filter) => {
          const current = filter.slug === active;
          return (
            <li key={filter.name}>
              <Link
                href={filter.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "type-label block border px-3.5 py-[9px] transition-colors",
                  current
                    ? "border-paper-text-primary bg-paper-text-primary text-paper-bg"
                    : "border-paper-line-read text-paper-text-secondary hover:border-paper-text-primary hover:text-paper-text-primary",
                )}
              >
                {filter.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
