import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link, { sitePath } from "@/components/Link";
import type { BookEntry, BookTocEntry } from "@/lib/book/load";
import { bookPath } from "@/lib/book/paths";
import { cn } from "@/utils/cn";

export type TocSection = BookTocEntry & { children: BookTocEntry[] };

/** The page's headings as sections, each with its subsections. */
export function tocTree(toc: BookTocEntry[]): TocSection[] {
  const tree: TocSection[] = [];
  for (const entry of toc) {
    if (entry.level === 2) tree.push({ ...entry, children: [] });
    else tree[tree.length - 1]?.children.push(entry);
  }
  return tree;
}

/** The heading being read: the last one (section or subsection) above a line a third down the window. */
function useCurrent(ids: string[]) {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    const headings = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    const mark = () => {
      const line = window.innerHeight / 3;
      const passed = headings.filter((el) => el.getBoundingClientRect().top <= line);
      setCurrent(passed.length ? passed[passed.length - 1].id : null);
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    return () => {
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", mark);
    };
  }, [ids]);
  return current;
}

const noSubscription = () => () => {};

const row = "block border-l py-1 transition-colors hover:text-paper-text-primary";

/*
 * The rail beside a page of The Book of Swarm, drawn like a blog post's (7595:989), after Fable's
 * advice (24 Oct): "On this page" lists the chapter's sections, and opens the subsections of the
 * section being read (1.1.1 under 1.1), one step in; the subsection in view takes the ink line,
 * its section turns dark without it. Without JavaScript every subsection shows. Then the book's
 * pages, flat, the one being read marked. The rail scrolls on its own when taller than the
 * window, keeping the item in view on screen. No frame of its own yet (docs/missing-content.md).
 */
export function BookRail({ slug, toc, contents }: { slug: string; toc: BookTocEntry[]; contents: BookEntry[] }) {
  const tree = tocTree(toc);
  const current = useCurrent(toc.map((t) => t.id));
  // true once the page runs in a browser (false while rendered at build time, so without JavaScript every subsection shows)
  const mounted = useSyncExternalStore(noSubscription, () => true, () => false);
  const open = tree.find((s) => s.id === current || s.children.some((c) => c.id === current))?.id ?? null;

  // keep the item being read in view inside the rail, without moving the page
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = rail.current?.closest("aside");
    const item = current ? rail.current?.querySelector<HTMLElement>(`[data-toc="${current}"]`) : null;
    if (!box || !item || box.scrollHeight <= box.clientHeight) return;
    const top = item.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop, bottom = top + item.offsetHeight;
    if (top < box.scrollTop + 48) box.scrollTop = Math.max(0, top - 48);
    else if (bottom > box.scrollTop + box.clientHeight - 48) box.scrollTop = bottom - box.clientHeight + 48;
  }, [current]);

  const href = (id: string) => sitePath(`${bookPath(slug)}#${id}`);
  return (
    <div ref={rail} className="flex flex-col gap-10">
      {tree.length > 0 && (
        <nav aria-label="On this page" className="hidden lg:block">
          <p className="type-label text-paper-text-muted">On this page</p>
          <ol className="mt-5 flex flex-col gap-0.5">
            {tree.map((section) => {
              const here = section.id === current;
              const inside = section.id === open;
              return (
                <li key={section.id}>
                  <a
                    href={href(section.id)}
                    data-toc={section.id}
                    aria-current={here ? "location" : undefined}
                    className={cn(
                      "type-body-small pl-4",
                      row,
                      here ? "border-paper-text-primary text-paper-text-primary" : "border-paper-line-default",
                      !here && (inside ? "text-paper-text-primary" : "text-paper-text-secondary"),
                    )}
                  >
                    {section.text}
                  </a>
                  {section.children.length > 0 && (
                    <ol hidden={mounted && !inside} className="flex flex-col">
                      {section.children.map((sub) => (
                        <li key={sub.id}>
                          <a
                            href={href(sub.id)}
                            data-toc={sub.id}
                            aria-current={sub.id === current ? "location" : undefined}
                            className={cn(
                              "type-body-small py-0.5 pl-8",
                              row,
                              sub.id === current ? "border-paper-text-primary text-paper-text-primary" : "border-paper-line-default text-paper-text-secondary",
                            )}
                          >
                            {sub.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}
      <nav aria-label="The Book of Swarm" className="hidden lg:block">
        <p className="type-label text-paper-text-muted">The Book of Swarm</p>
        <ul className="mt-5 flex flex-col gap-0.5">
          {contents.map((entry) => (
            <li key={entry.slug}>
              <Link
                href={bookPath(entry.slug)}
                aria-current={entry.slug === slug ? "page" : undefined}
                className={cn("type-body-small pl-4", row, entry.slug === slug ? "border-paper-text-primary text-paper-text-primary" : "border-paper-line-default text-paper-text-secondary")}
              >
                {entry.number && <span className="text-paper-text-muted">{entry.number.replace(/^(Chapter|Part) /, "")} </span>}
                {entry.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/*
 * Below 1024, where the rail is hidden: the same contents in a closed "On this page" above the
 * text, opening to the sections with their subsections (native <details>, no JavaScript). A trial
 * for Andrea: no frame shows it (docs/missing-content.md).
 */
export function BookContentsInline({ slug, toc }: { slug: string; toc: BookTocEntry[] }) {
  const tree = tocTree(toc);
  if (tree.length === 0) return null;
  const href = (id: string) => sitePath(`${bookPath(slug)}#${id}`);
  return (
    <details data-pagefind-ignore="all" className="group mb-10 border-y border-paper-line-default lg:hidden">
      <summary className="type-label flex cursor-pointer list-none items-center justify-between py-4 text-paper-text-primary [&::-webkit-details-marker]:hidden">
        On this page
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true" className="size-4 rotate-90 transition-transform group-open:-rotate-90">
          <path d="M6 3.5 10.5 8 6 12.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <ol className="flex flex-col gap-1 pb-5">
        {tree.map((section) => (
          <li key={section.id}>
            <a href={href(section.id)} className="type-body-small block py-1 text-paper-text-primary hover:underline">
              {section.text}
            </a>
            {section.children.length > 0 && (
              <ol className="flex flex-col pl-5">
                {section.children.map((sub) => (
                  <li key={sub.id}>
                    <a href={href(sub.id)} className="type-body-small block py-0.5 text-paper-text-secondary hover:underline">
                      {sub.text}
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </details>
  );
}
