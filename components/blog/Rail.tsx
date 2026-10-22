import { useEffect, useState, useSyncExternalStore } from "react";
import { sitePath } from "@/components/Link";
import type { TocEntry } from "@/lib/blog/types";
import { cn } from "@/utils/cn";

const noSubscription = () => () => {};

/*
 * The rail beside a post (7595:989): "On this page" with the section in view marked by an
 * ink line, then "Share". The full URL is only known in the browser; the server renders
 * the path, so both share actions still work as plain links without JavaScript.
 */
/** `part`: the id of the part of the post this rail stands beside, when the post has several (see below). */
export function Rail({ path, sections, part }: { path: string; sections: TocEntry[]; part?: string }) {
  const url = useSyncExternalStore(noSubscription, () => window.location.href.split("#")[0], () => sitePath(path));
  const [current, setCurrent] = useState(sections[0]?.id);
  const [copied, setCopied] = useState(false);
  // A post cut by a dot band has a rail beside each part; only the one whose part holds the
  // middle of the window shows, so two never appear at once. Without JavaScript both stay.
  const [shown, setShown] = useState(true);
  useEffect(() => {
    const el = part ? document.getElementById(part) : null;
    if (!el) return;
    const check = () => {
      const r = el.getBoundingClientRect(), mid = window.innerHeight / 2;
      setShown(r.top <= mid && r.bottom >= mid);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [part]);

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

  async function copy(event: React.MouseEvent) {
    try {
      await navigator.clipboard.writeText(url);
      event.preventDefault();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be refused; the link itself still leads to this page.
    }
  }

  const action = "type-action text-paper-text-primary hover:text-paper-accent";
  return (
    <div className={cn("flex flex-col gap-5 transition-opacity duration-300", !shown && "pointer-events-none opacity-0")} aria-hidden={!shown || undefined}>
      {sections.length > 0 && (
        <nav aria-label="On this page" className="hidden lg:block">
          <p className="type-label text-paper-text-muted">On this page</p>
          <ul className="mt-5 flex flex-col gap-0.5">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={sitePath(`${path}#${section.id}`)}
                  aria-current={section.id === current ? "location" : undefined}
                  className={cn(
                    "type-body-small block border-l py-1 pl-4 transition-colors hover:text-paper-text-primary",
                    section.id === current ? "border-paper-text-primary text-paper-text-primary" : "border-paper-line-default text-paper-text-secondary",
                  )}
                >
                  {section.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className={cn("flex flex-col items-start gap-3", sections.length > 0 && "lg:border-t lg:border-paper-line-default lg:pt-6")}>
        <p className="type-label text-paper-text-muted">Share</p>
        <a href={url} onClick={copy} className={action}>
          {copied ? "Link copied" : "Copy link"}
        </a>
        <a href={`https://x.com/intent/tweet?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className={action}>
          X
        </a>
      </div>
    </div>
  );
}
