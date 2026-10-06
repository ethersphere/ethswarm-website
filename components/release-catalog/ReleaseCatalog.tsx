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

export function ReleaseCatalog({ releases }: { releases: Release[] }) {
  // A shared link's filters come from the URL; the server renders the unfiltered view.
  const search = useSyncExternalStore(subscribeToNothing, () => window.location.search, () => "");
  const urlFilters = useMemo(() => (search ? filtersFromUrl(search) : NO_FILTERS), [search]);
  // null until the visitor changes something; from then on their choices win.
  const [chosen, setChosen] = useState<Filters | null>(null);
  const filters = chosen ?? urlFilters;
  const searchRef = useRef<HTMLInputElement>(null);

  const years = useMemo(() => [...new Set(releases.map((r) => r.date.slice(0, 4)))].sort().reverse(), [releases]);

  const sinceSet = useMemo(
    () => (filters.since ? new Set(releasesSince(releases, filters.since.repo, filters.since.version)) : null),
    [releases, filters.since],
  );
  const visible = useMemo(() => new Set(releases.filter((r) => matches(r, filters, sinceSet))), [releases, filters, sinceSet]);
  // The mobile repo tabs filter only the merged list; desktop lanes stay whole.
  const visibleMobile = useMemo(
    () => new Set([...visible].filter((r) => !filters.repo || r.repo === filters.repo)),
    [visible, filters.repo],
  );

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
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex h-10 min-w-0 flex-1 basis-80 items-center gap-2 rounded-md border border-line-strong bg-bg-surface px-3">
          <SearchIcon className="size-4 shrink-0 text-text-muted" />
          <span className="sr-only">Search releases</span>
          <input
            ref={searchRef}
            type="search"
            value={filters.query}
            onChange={(e) => update({ query: e.target.value })}
            placeholder="Search releases, e.g. “stake” or “encrypt” — press / to focus"
            className="type-body-small w-full bg-transparent text-text-primary outline-none placeholder:text-text-muted"
          />
        </label>
        <button
          type="button"
          aria-pressed={filters.breakingOnly}
          onClick={() => update({ breakingOnly: !filters.breakingOnly })}
          className={cn(
            "type-body-small h-10 rounded-md border px-4",
            filters.breakingOnly
              ? "border-text-primary bg-text-primary text-bg-surface"
              : "border-line-strong bg-bg-surface text-text-primary hover:border-text-muted",
          )}
        >
          Breaking only
        </button>
        <p className="type-caption text-text-muted tabular-nums" aria-live="polite">
          {visible.size} / {releases.length} releases
        </p>
      </div>

      <div className="mt-4">
        <SinceControl
          releases={releases}
          since={filters.since}
          onApply={(since) => update({ since })}
          onClear={() => update({ since: null })}
        />
      </div>

      <div className="mt-8">
        {visible.size === 0 && (
          <p className="type-body mb-6 rounded-md border border-line-default bg-bg-surface p-4 text-text-secondary">
            No releases match. Try a different word, or clear the filters.
          </p>
        )}
        <Lanes releases={releases} years={years} visible={visible} term={filters.query.trim()} focusRepo={filters.since?.repo ?? null} />
        <MobileList
          releases={releases}
          years={years}
          visible={visibleMobile}
          term={filters.query.trim()}
          repo={filters.repo}
          onRepoChange={(repo) => update({ repo })}
        />
      </div>
    </div>
  );
}
