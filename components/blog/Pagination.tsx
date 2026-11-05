import Link from "@/components/Link";
import { cn } from "@/utils/cn";

/*
 * Numbered pages, on paper. `base` is the list's first page, e.g. /blog/ or /blog/events/.
 * The blog frames show no paging; this stays until the design says how the archive is reached.
 * Each link lands on the list itself (#recent on a first page, #posts on a numbered one), not on
 * the masthead above it (Gasper, 5 Nov).
 */
export function Pagination({ base, page, pages }: { base: string; page: number; pages: number }) {
  if (pages <= 1) return null;
  const href = (n: number) => (n === 1 ? `${base}#recent` : `${base}page/${n}/#posts`);
  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center gap-2">
      {page > 1 && (
        <Link href={href(page - 1)} className="type-action mr-2 text-paper-accent hover:underline">
          ← Newer
        </Link>
      )}
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <Link
          key={n}
          href={href(n)}
          aria-current={n === page ? "page" : undefined}
          className={cn(
            "type-label flex size-9 items-center justify-center border tabular-nums transition-colors",
            n === page ? "border-paper-text-primary bg-paper-text-primary text-paper-bg" : "border-transparent text-paper-text-secondary hover:border-paper-line-read hover:text-paper-text-primary",
          )}
        >
          {n}
        </Link>
      ))}
      {page < pages && (
        <Link href={href(page + 1)} className="type-action ml-2 text-paper-accent hover:underline">
          Older →
        </Link>
      )}
    </nav>
  );
}
