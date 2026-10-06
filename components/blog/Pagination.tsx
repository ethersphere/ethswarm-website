import Link from "@/components/Link";
import { cn } from "@/utils/cn";

/** Numbered pages. `base` is the list's first page, e.g. /blog/ or /blog/events/. */
export function Pagination({ base, page, pages }: { base: string; page: number; pages: number }) {
  if (pages <= 1) return null;
  const href = (n: number) => (n === 1 ? base : `${base}page/${n}/`);
  return (
    <nav aria-label="Pages" className="mt-16 flex flex-wrap items-center gap-2">
      {page > 1 && (
        <Link href={href(page - 1)} className="type-body-small mr-2 text-accent-default hover:underline">
          ← Newer
        </Link>
      )}
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <Link
          key={n}
          href={href(n)}
          aria-current={n === page ? "page" : undefined}
          className={cn(
            "type-body-small flex size-9 items-center justify-center border tabular-nums transition-colors",
            n === page ? "border-light-edge bg-bg-surface text-text-primary" : "border-transparent text-text-secondary hover:border-line-default hover:text-text-primary",
          )}
        >
          {n}
        </Link>
      ))}
      {page < pages && (
        <Link href={href(page + 1)} className="type-body-small ml-2 text-accent-default hover:underline">
          Older →
        </Link>
      )}
    </nav>
  );
}
