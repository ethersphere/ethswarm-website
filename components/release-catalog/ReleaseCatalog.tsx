import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { SearchIcon } from "@/components/icons";
import { releasesSince, type Release } from "@/lib/releases/types";
import { cn } from "@/utils/cn";
import { filtersFromUrl, filtersToSearch, matches, NO_FILTERS, type Filters } from "./filters";
import { Lanes } from "./Lanes";
import { MobileList } from "./MobileList";
import { SinceControl } from "./SinceControl";

/*
 * The release catalog, ported from the standalone swarm-release-catalog page.
 * Every release is in the server-rendered HTML; this component only filters it.
 */
const subscribeToNothing = () => () => {};

// Below 640px the design shortens the search placeholder; the server renders the long one.
const PHONE = "(max-width: 639px)";
const subscribeToPhone = (onChange: () => void) => {
  const query = window.matchMedia(PHONE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export function ReleaseCatalog({ releases }: { releases: Release[] }) {
  // A shared link's filters come from the URL; the server renders the unfiltered view.
  const search = useSyncExternalStore(subscribeToNothing, () => window.location.search, () => "");
  const urlFilters = useMemo(() => (search ? filtersFromUrl(search) : NO_FILTERS), [search]);
  // null until the visitor changes something; from then on their choices win.
  const [chosen, setChosen] = useState<Filters | null>(null);
  const filters = chosen ?? urlFilters;
  const searchRef = useRef<HTMLInputElement>(null);
  const phone = useSyncExternalStore(subscribeToPhone, () => window.matchMedia(PHONE).matches, () => false);

  const years = useMemo(() => [...new Set(releases.map((r) => r.date.slice(0, 4)))].sort().reverse(), [releases]);

  const sinceSet = useMemo(
    () => (filters.since ? new Set(releasesSince(releases, filters.since.repo, filters.since.version)) : null),
    [releases, filters.since],
  );
  const visible = useMemo(() => new Set(releases.filter((r) => matches(r, filters, sinceSet))), [releases, filters, sinceSet]);

  // Keep the URL in sync so any view can be shared as a link.
  useEffect(() => {
    if (!chosen) return;
    try {
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${filtersToSearch(filters)}`);
    } catch {
      // Some embedded contexts block URL changes; the page works without it.
    }
  }, [filters, chosen]);

  // "/" focuses search from anywhere; Escape clears it.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const input = searchRef.current;
      if (!input) return;
      const typing = event.target instanceof HTMLElement && ["INPUT", "SELECT", "TEXTAREA"].includes(event.target.tagName);
      if (event.key === "/" && !typing) {
        event.preventDefault();
        input.focus();
      } else if (event.key === "Escape" && document.activeElement === input) {
        setChosen((c) => ({ ...(c ?? urlFilters), query: "" }));
        input.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [urlFilters]);

  const update = (patch: Partial<Filters>) => setChosen((c) => ({ ...(c ?? urlFilters), ...patch }));

  return (
    <div>
      {/* Pinned under the site header while the lanes scroll past (desktop). */}
      <div className="mt-8 flex flex-wrap items-center gap-3 border-b border-line-default bg-bg-page pb-3 sm:sticky sm:top-14 sm:z-30 lg:top-9 sm:mt-9 sm:pt-3 sm:pr-4">
        <label className="flex h-9 w-142 max-w-full items-center gap-2 border border-line-default bg-bg-page px-3 transition-colors focus-within:border-light-edge">
          <SearchIcon className="size-5 shrink-0 text-text-secondary opacity-75" />
          <span className="sr-only">Search releases</span>
          <input
            ref={searchRef}
            type="search"
            value={filters.query}
            onChange={(e) => update({ query: e.target.value })}
            placeholder={phone ? "search releases" : "search releases, e.g. 'stake' or 'encrypt'… (press / to focus)"}
            className="type-label-value w-full bg-transparent text-text-primary outline-none placeholder:text-text-muted"
          />
        </label>
        <button
          type="button"
          aria-pressed={filters.breakingOnly}
          title="Show only confirmed breaking changes"
          onClick={() => update({ breakingOnly: !filters.breakingOnly })}
          className={cn(
            "type-caption inline-flex h-6 items-center border bg-bg-page px-2 whitespace-nowrap transition-colors sm:ml-auto",
            filters.breakingOnly
              ? "border-light-edge text-text-primary"
              : "border-line-default text-text-secondary hover:border-bg-page hover:bg-bg-surface", // "Filter" Hover (7348:3637)
          )}
        >
          Breaking only
        </button>
        <p className="type-caption whitespace-nowrap text-text-muted tabular-nums" aria-live="polite">
          {visible.size} / {releases.length} entries
        </p>
      </div>

      <SinceControl
        // A shared link's version fills the selects once the URL has been read.
        key={filters.since ? `${filters.since.repo}@${filters.since.version}` : "none"}
        releases={releases}
        since={filters.since}
        onApply={(since) => update({ since })}
        onClear={() => update({ since: null })}
      />

      <Lanes releases={releases} years={years} visible={visible} term={filters.query.trim()} focusRepo={filters.since?.repo ?? null} />
      <MobileList releases={releases} years={years} visible={visible} term={filters.query.trim()} />
      {visible.size === 0 && <p className="type-body-small py-15 text-center text-text-secondary">No entries match that search.</p>}
    </div>
  );
}
