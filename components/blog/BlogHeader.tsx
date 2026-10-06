import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { CATEGORIES } from "@/lib/blog/types";
import { cn } from "@/utils/cn";

/** Top band of the "Swarm News" wireframe: title and category tabs. `active` is a category slug, or null for Latest. */
export function BlogHeader({ active }: { active: string | null }) {
  const tabs = [{ name: "Latest", href: "/blog/", slug: null }, ...CATEGORIES.map((c) => ({ name: c.name, href: `/blog/${c.slug}/`, slug: c.slug }))];
  return (
    <section className="bg-bg-page">
      <Container className="pt-16 pb-8">
        <h1 className="type-h2 max-w-xl text-text-primary">Swarm news. An open-source, censorship-resistant blog hosted on Swarm.</h1>
        <nav aria-label="Blog categories" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const current = tab.slug === active;
              return (
                <li key={tab.name}>
                  <Link
                    href={tab.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "type-body-small block rounded-md px-3 py-1.5",
                      current ? "bg-text-primary text-bg-surface" : "text-text-primary hover:bg-bg-surface-hover",
                    )}
                  >
                    {tab.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
