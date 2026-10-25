import Head from "next/head";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/Link";
import { longDate } from "@/components/blog/meta";
import { SearchIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { navigation } from "@/data/navigation";

/*
 * Site search: pages, blog posts and papers, from the Pagefind index built with the site
 * (scripts/search-index.mjs). The nav's field sends the query here as ?q=…; typing here
 * searches as you go and keeps the address in step (replaceState, no navigation).
 *
 * No hi-fi design yet: drawn after Andrea's lo-fi results frame for the Paper Library
 * (7127:4752): the field, a count, then one row per result: where it is (and a post's date),
 * its title, the section it opens at, and the passage with the words found in it
 * (docs/missing-content.md).
 */

type Result = { url: string; title: string; section: string; date: string; excerpt: string };
type Data = {
  url: string;
  meta: { title?: string; date?: string };
  excerpt: string;
  sub_results?: { title: string; url: string; excerpt: string; locations: number[] }[];
};
type Pagefind = {
  options: (o: { baseUrl?: string; excerptLength?: number }) => Promise<void>;
  init: () => Promise<void>;
  search: (q: string) => Promise<{ results: { data: () => Promise<Data> }[] }>;
};

/*
 * One result: the page, opened at the section where the words were found most (its heading's
 * anchor), with that section's passage and name; a blog post carries its date.
 */
function toResult(d: Data): Result {
  const title = d.meta.title ?? d.url;
  const best = (d.sub_results ?? [])
    .filter((s) => s.url.includes("#") && s.title !== title)
    .sort((a, b) => b.locations.length - a.locations.length)[0];
  return {
    url: best?.url ?? d.url,
    title,
    section: best?.title ?? "",
    date: d.meta.date ? longDate(d.meta.date) : "",
    excerpt: best?.excerpt ?? d.excerpt,
  };
}

const PAGE = 20;

/** Where a result is: the menu's name for its page, or the section it belongs to. */
const PLACES = new Map<string, string>([
  ["/", "Home"],
  ["/blog", "Blog"],
  ["/papers", "Papers"],
  ["/events", "Events"],
  ...navigation.flatMap((g) => [...(g.href ? [[g.href, g.label] as [string, string]] : []), ...(g.items ?? []).map((i) => [i.href, i.name] as [string, string])]),
]);
const place = (url: string) => {
  const first = "/" + (url.split("/").filter(Boolean)[0] ?? "");
  return PLACES.get(first) ?? PLACES.get(url.replace(/\/$/, "")) ?? "";
};

/* The index is a set of static files next to the pages: load its script from the site root,
   which the page's <base> gives (so it works under /bzz/<hash>/ too). */
let loading: Promise<Pagefind> | null = null;
function pagefind() {
  loading ??= import(/* webpackIgnore: true */ /* turbopackIgnore: true */ new URL("pagefind/pagefind.js", document.baseURI).href).then(async (pf: Pagefind) => {
    // Results as site paths ("/blog/…"), which Link places under the site's root itself; left to
    // its default, Pagefind prefixes the folder it was loaded from, so under /bzz/<hash>/ every
    // link carried that folder twice.
    await pf.options({ baseUrl: "/" });
    await pf.init();
    return pf;
  });
  return loading;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [state, setState] = useState<"idle" | "searching" | "done" | "failed">("idle");
  const [results, setResults] = useState<Result[]>([]);
  const [all, setAll] = useState<Awaited<ReturnType<Pagefind["search"]>>["results"]>([]);
  const input = useRef<HTMLInputElement>(null);
  const run = useRef(0);

  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Search for a query (after a short pause while typing), keeping the address in step.
  const find = (value: string, pause: number) => {
    setQuery(value);
    const q = value.trim();
    const url = new URL(window.location.href);
    if (q) url.searchParams.set("q", q);
    else url.searchParams.delete("q");
    window.history.replaceState(window.history.state, "", url);
    clearTimeout(timer.current);
    const id = ++run.current;
    if (!q) {
      setState("idle");
      setResults([]);
      return;
    }
    setState("searching");
    timer.current = setTimeout(async () => {
      try {
        const pf = await pagefind();
        const found = await pf.search(q);
        const first = await Promise.all(found.results.slice(0, PAGE).map((r) => r.data()));
        if (id !== run.current) return;
        setAll(found.results);
        setResults(first.map(toResult));
        setState("done");
      } catch {
        if (id === run.current) setState("failed");
      }
    }, pause);
  };

  // The query from the address, once on arrival.
  useEffect(() => {
    const arrive = () => {
      const q = new URLSearchParams(window.location.search).get("q") ?? "";
      if (q) find(q, 0);
      else input.current?.focus();
    };
    arrive();
    return () => clearTimeout(timer.current);
  }, []);

  const more = async () => {
    const next = await Promise.all(all.slice(results.length, results.length + PAGE).map((r) => r.data()));
    setResults((rs) => [...rs, ...next.map(toResult)]);
  };

  return (
    <>
      <Head>
        <title>Search · Swarm</title>
        <meta name="robots" content="noindex" />
      </Head>
      <Container className="pt-24 pb-20 lg:pt-20">
        <div className="max-w-[45rem]">
          <h1 className="type-h2 text-text-primary">Search</h1>
          <form role="search" onSubmit={(e) => e.preventDefault()} className="mt-8">
            <label className="flex h-12 items-center gap-3 border border-line-default px-4 focus-within:border-line-strong">
              <SearchIcon className="size-5 shrink-0 text-text-secondary" />
              <span className="sr-only">Search the site</span>
              <input
                ref={input}
                type="search"
                name="q"
                value={query}
                onChange={(e) => find(e.target.value, 200)}
                placeholder="Pages, blog posts and papers"
                enterKeyHint="search"
                className="type-body w-full bg-transparent text-text-primary outline-none placeholder:text-text-muted"
              />
            </label>
          </form>

          <p className="type-caption mt-4 min-h-4 text-text-muted" aria-live="polite">
            {state === "searching" && "Searching…"}
            {state === "failed" && "Search is not available right now."}
            {state === "done" && (all.length ? `${all.length} ${all.length === 1 ? "result" : "results"}` : `No results for “${query.trim()}”`)}
          </p>

          {state === "done" && results.length > 0 && (
            <ol className="mt-8">
              {results.map((r) => (
                <li key={r.url} className="hairline-t">
                  <Link href={r.url} className="group block py-6 outline-none focus-visible:outline-1 focus-visible:outline-text-primary">
                    <span className="type-label block text-text-muted">{[place(r.url), r.date].filter(Boolean).join(" · ")}</span>
                    <span className="type-h3 mt-1.5 block text-text-primary group-hover:underline group-hover:underline-offset-4">{r.title}</span>
                    {r.section && <span className="type-body-small mt-1 block text-text-muted">{r.section}</span>}
                    {/* Pagefind's excerpt: the page's own text, escaped, with the words found in <mark>. */}
                    <span className="search-excerpt type-body-small mt-2 block text-text-secondary" dangerouslySetInnerHTML={{ __html: r.excerpt }} />
                  </Link>
                </li>
              ))}
            </ol>
          )}
          {state === "done" && results.length < all.length && (
            <button type="button" onClick={more} className="type-action mt-6 h-9 cursor-pointer border border-line-default px-5 text-text-primary hover:border-line-strong">
              Show more results
            </button>
          )}
        </div>
      </Container>
    </>
  );
}
