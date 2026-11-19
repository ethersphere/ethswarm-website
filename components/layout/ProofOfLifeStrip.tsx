import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "@/components/Link";
import { LiveFigure } from "@/components/LiveFigure";
import { ExternalLinkIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { bzzPriceUsd, nodesOnline } from "@/lib/live/sources";
import { useLive } from "@/lib/live/useLive";
import { shortDate, shortTitle, useNextEvent } from "@/lib/next-event";
import { cn } from "@/utils/cn";

const nodeFormat = new Intl.NumberFormat("en-US");
const usdFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 3,
});

/*
 * "Proof of life strip", the dark version (Figma 7363:533 sticker sheet, as used on the
 * Release Catalog hi-fi frame 7348:4496): one quiet mono line on the page black. Fixed to
 * the bottom of the viewport on every page (Andrea, Figma comment 23 Sep).
 *
 * It appears once the hero has scrolled away and retracts when the hero comes back (#19),
 * so it never sits on the hero artwork: hidden on first paint, fade only, no movement.
 * The hero is the section marked `data-hero`; a page without one (the Release Catalog)
 * shows the strip after one viewport of scroll.
 * Not below 768 (Andrea, #44: pinned, it took the phone's thumb zone and repeated the hero).
 *
 * While an event is still to come, it has a slot at the right end of the strip, linking to
 * /events/ (trial for review, Gasper 18 Nov; not a frame of Andrea's): from 1024, with the
 * event's name from 1280. No event to come, or on the Events pages: the strip as before.
 */
function useHeroGone() {
  const { asPath } = useRouter();
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (hero) {
      const observer = new IntersectionObserver(([entry]) => setGone(!entry.isIntersecting));
      observer.observe(hero);
      return () => observer.disconnect();
    }
    const onScroll = () => setGone(window.scrollY >= window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [asPath]);
  return gone;
}

export function ProofOfLifeStrip() {
  const nodes = useLive(nodesOnline);
  const price = useLive(bzzPriceUsd);
  const shown = useHeroGone();
  const next = useNextEvent();
  // The route, not the address: under /bzz/<hash>/ the address differs between the built page and the browser.
  const onEvents = useRouter().pathname.startsWith("/events");

  return (
    <aside
      aria-label="Network status"
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 max-md:hidden border-t border-line-default bg-bg-page transition-[opacity,visibility] duration-300 motion-reduce:transition-none",
        shown ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <Container>
        <div className="type-caption flex h-8 items-center gap-8 overflow-x-auto whitespace-nowrap text-text-muted">
          <span className="flex items-center gap-2 px-2">
            <span
              aria-hidden="true"
              className={cn("size-1.5 rounded-full", nodes.status === "ok" ? "bg-green-name" : "bg-line-strong")}
            />
            <span>
              <LiveFigure state={nodes} format={(n) => nodeFormat.format(n)} className="min-w-[4ch] text-right" /> nodes
              online
            </span>
          </span>
          <span className="px-2">
            BZZ: <LiveFigure state={price} format={(p) => usdFormat.format(p)} className="min-w-[5ch]" />
          </span>
          <a
            href="https://swarmscan.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:font-medium hover:text-text-primary"
          >
            Network Stats
            <ExternalLinkIcon className="size-3" strokeWidth={0.75 * (16 / 12)} />
          </a>
          <a href="https://docs.ethswarm.org/" target="_blank" rel="noopener noreferrer" className="px-3.5 hover:font-medium hover:text-text-primary">
            Docs
          </a>
          {next && !onEvents && (
            <Link href="/events/#next" className="group ml-auto flex h-8 items-center gap-4 border-l border-line-default pl-6 max-lg:hidden">
              <span className="font-medium tracking-[0.03rem] text-green-name uppercase">{next.live ? "Live now" : "Next event"}</span>
              <span className="text-text-primary group-hover:underline group-hover:underline-offset-2">
                <span className="max-xl:hidden">{shortTitle(next.event.title)} · </span>
                {shortDate(next.event.date)}, {next.event.time}
              </span>
              <span aria-hidden="true" className="text-accent-default">
                →
              </span>
            </Link>
          )}
        </div>
      </Container>
    </aside>
  );
}
