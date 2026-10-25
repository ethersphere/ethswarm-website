import { sitePath } from "@/components/Link";
import { SearchIcon } from "@/components/icons";
import { cn } from "@/utils/cn";

/*
 * The search field in the nav and the phone menu: a plain GET form to /search/?q=…, so it
 * needs no script to submit and works at a root and under /bzz/<hash>/ (sitePath).
 */
export function SearchField({ className, placeholderClass }: { className?: string; placeholderClass: string }) {
  return (
    <form role="search" action={sitePath("/search/")} method="get" className={className}>
      <label className="contents">
        <SearchIcon className="size-5 shrink-0 text-text-secondary" />
        <span className="sr-only">Search the site</span>
        <input
          type="search"
          name="q"
          placeholder="Search"
          enterKeyHint="search"
          className={cn("type-nav w-full bg-transparent text-text-primary outline-none", placeholderClass)}
        />
      </label>
    </form>
  );
}
