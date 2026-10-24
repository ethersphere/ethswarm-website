import { useEffect, useState } from "react";
import Link, { sitePath } from "@/components/Link";
import type { BookEntry, BookTocEntry } from "@/lib/book/load";
import { bookPath } from "@/lib/book/paths";
import { cn } from "@/utils/cn";

/*
 * The rail beside a page of The Book of Swarm, drawn like a blog post's (7595:989): "On this
 * page" with the section in view marked by an ink line, then the book's chapters, the one
 * being read marked. No frame of its own yet (docs/missing-content.md).
 */
export function BookRail({ slug, sections, contents }: { slug: string; sections: BookTocEntry[]; contents: BookEntry[] }) {
  const [current, setCurrent] = useState(sections[0]?.id);
  useEffect(() => {
    const headings = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => el !== null);
    const mark = () => {
      const passed = headings.filter((el) => el.getBoundingClientRect().top < 140);
      setCurrent((passed[passed.length - 1] ?? headings[0])?.id);
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    return () => window.removeEventListener("scroll", mark);
  }, [sections]);

  const row = "type-body-small block border-l py-1 pl-4 transition-colors hover:text-paper-text-primary";
  return (
    <div className="flex flex-col gap-10">
      {sections.length > 0 && (
        <nav aria-label="On this page" className="hidden lg:block">
          <p className="type-label text-paper-text-muted">On this page</p>
          <ul className="mt-5 flex flex-col gap-0.5">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={sitePath(`${bookPath(slug)}#${section.id}`)}
                  aria-current={section.id === current ? "location" : undefined}
                  className={cn(row, section.id === current ? "border-paper-text-primary text-paper-text-primary" : "border-paper-line-default text-paper-text-secondary")}
                >
                  {section.text}
                </a>
              </li>
            ))}
          </ul>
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
                className={cn(row, entry.slug === slug ? "border-paper-text-primary text-paper-text-primary" : "border-paper-line-default text-paper-text-secondary")}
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
