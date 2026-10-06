import { SearchIcon } from "@/components/icons";
import { cn } from "@/utils/cn";

// TODO: search scope is not decided yet (see HANDOVER). The field is visual only.
export function SearchField({ className }: { className?: string }) {
  return (
    <label className={cn("flex items-center gap-2 rounded-md border border-line-default bg-bg-surface px-3", className)}>
      <SearchIcon className="size-4 shrink-0 text-text-muted" />
      <span className="sr-only">Search</span>
      <input
        type="search"
        placeholder="Search"
        className="type-body-small w-full bg-transparent text-text-primary outline-none placeholder:text-text-muted"
      />
    </label>
  );
}
