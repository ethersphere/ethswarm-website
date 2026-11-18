import { useRouter } from "next/router";
import type { ReactNode } from "react";
import { EventLine } from "@/components/layout/EventLine";
import { ProofOfLifeStrip } from "@/components/layout/ProofOfLifeStrip";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

/*
 * Which pages site search indexes (scripts/search-index.mjs): every page's content, not the
 * nav, footer or strip, and not the pages that only list other pages (the blog's index,
 * categories and their numbered pages, the events filters) or the search page itself, so a
 * post is found once, on its own page.
 */
function indexed(path: string) {
  const p = path.split(/[?#]/)[0];
  if (/^\/blog\/\d{4}\//.test(p)) return true;
  if (p.startsWith("/blog")) return false;
  if (/^\/events\/(community-calls|workshops)\//.test(p)) return false;
  return !p.startsWith("/search") && !p.startsWith("/404");
}

/** Page frame: nav, the next event's line (while one is announced), content, footer, and the strip fixed to the bottom of the screen. */
export function Layout({ children }: { children: ReactNode }) {
  const { asPath } = useRouter();
  return (
    <div className="flex min-h-screen flex-col md:pb-8">
      <SiteHeader />
      <EventLine />
      <main className="flex-1" data-pagefind-body={indexed(asPath) ? "" : undefined}>
        {children}
      </main>
      <SiteFooter />
      <ProofOfLifeStrip />
    </div>
  );
}
