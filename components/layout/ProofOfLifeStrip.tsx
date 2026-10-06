import { LiveFigure } from "@/components/LiveFigure";
import { MeterIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { bzzPriceUsd, nodesOnline } from "@/lib/live/sources";
import { useLive } from "@/lib/live/useLive";
import { cn } from "@/utils/cn";

const nodeFormat = new Intl.NumberFormat("en-US");
const usdFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 3,
});

function Divider() {
  return <span aria-hidden="true" className="hidden h-4 w-px bg-line-default sm:block" />;
}

/*
 * "Proof of life strip", from Figma. Fixed to the bottom of the viewport on every
 * page (Andrea, Figma comment 23 Sep). Two variants differ only in background.
 */
export function ProofOfLifeStrip({ tone = "page" }: { tone?: "page" | "surface" }) {
  const nodes = useLive(nodesOnline);
  const price = useLive(bzzPriceUsd);

  return (
    <aside
      aria-label="Network status"
      className={cn("fixed inset-x-0 bottom-0 z-30 border-t border-line-default", tone === "page" ? "bg-bg-page" : "bg-bg-surface")}
    >
      <Container>
        <div className="type-caption flex h-10 items-center gap-4 overflow-x-auto whitespace-nowrap text-text-primary sm:gap-6">
          <span className="flex items-center gap-2 sm:pl-2">
            <span
              aria-hidden="true"
              className={cn("size-2.5 rounded-full", nodes.status === "ok" ? "bg-green-name" : "bg-line-strong")}
            />
            <span>
              <LiveFigure state={nodes} format={(n) => nodeFormat.format(n)} className="min-w-[4ch] text-right" /> nodes
              online
            </span>
          </span>
          <Divider />
          <span>
            BZZ:{" "}
            <LiveFigure state={price} format={(p) => usdFormat.format(p)} className="min-w-[5ch] text-text-secondary" />
          </span>
          <Divider />
          <a
            href="https://swarmscan.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-accent-default"
          >
            <MeterIcon className="size-5" />
            <span className="hidden sm:inline">Network Stats</span>
            <span className="sr-only sm:hidden">Network Stats</span>
          </a>
          <Divider />
          <a
            href="https://docs.ethswarm.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-7 items-center rounded-md bg-line-default px-3.5 hover:bg-line-strong"
          >
            Docs
          </a>
        </div>
      </Container>
    </aside>
  );
}
