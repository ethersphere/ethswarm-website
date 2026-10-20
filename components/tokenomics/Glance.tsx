import { Container } from "@/components/layout/Container";
import { LiveFigure } from "@/components/LiveFigure";
import { GlanceIcon } from "@/components/sections/GlanceIcon";
import { InfoCard } from "@/components/sections/InfoCard";
import { glance } from "@/data/tokenomics";
import type { LiveState } from "@/lib/live/fetch";
import { rewardStats, storagePrice } from "@/lib/live/sources";
import { useLive } from "@/lib/live/useLive";
import { cn } from "@/utils/cn";

const bzz = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** `notesWidth`: the frame sets the circulating note in a 174 box, so it wraps after "or". */
function Fixed({ label, value, notes, notesWidth }: { label: string; value: string; notes: string[]; notesWidth?: string }) {
  return (
    <div className="md:w-[280px] md:shrink-0">
      <p className="type-label text-green-name">{label}</p>
      <p className="type-h3 mt-2 text-text-primary">{value}</p>
      <div className={cn("type-body-small mt-1 space-y-1 text-text-secondary", notesWidth)}>
        {notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
    </div>
  );
}

/*
 * A live figure on the card: a dash while loading (and with JavaScript off), the value when
 * it arrives, a dash marked unavailable on failure. The "live" dot beside the source says
 * the figure is read from the network, as on the frame; it goes once the figure is known to
 * be unavailable. `state` is absent where no source is wired yet (bandwidth price).
 */
function Live({ label, unit, source, state }: { label: string; unit: string; source: string; state?: LiveState<number> }) {
  const status = state?.status ?? "error";
  return (
    <div>
      <p className="type-label text-green-name">{label}</p>
      <p className="type-h3 mt-2 text-text-primary">
        <LiveFigure state={state ?? { status: "error" }} format={(v) => bzz.format(v)} className="min-w-[1ch]" /> {unit}
      </p>
      <p className="type-body-small mt-1 flex items-center gap-2 text-text-secondary">
        {source}
        {status === "error" ? (
          <span className="text-text-muted">· unavailable</span>
        ) : (
          <span className="flex items-center gap-2 text-text-primary">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-line-strong" />
            live
          </span>
        )}
      </p>
    </div>
  );
}

/*
 * "At a glance — BZZ" (Figma 7871:13419): the information card over the dot field. Total
 * supply and Circulating are fixed text; storage price and the redistribution pot are read
 * from swarmscan in the browser, as on the current Get BZZ page.
 */
export function Glance() {
  const price = useLive(storagePrice);
  const pot = useLive(rewardStats);
  const potAmount: LiveState<number> = pot.status === "ok" ? { status: "ok", value: pot.value.lastAmount } : pot;
  const states = [price, potAmount, undefined];
  return (
    <section className="relative overflow-x-clip" aria-labelledby="at-a-glance-bzz">
      {/* The frame's vertical stroke (x 1261, 944 tall), from 21px above the section down past
          it; above the following sections so their surfaces don't hide it. */}
      <div aria-hidden="true" className="vertical-rule pointer-events-none absolute top-[-21px] left-[calc(50%+541px)] z-10 hidden h-[944px] xl:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-2.5 h-[629px] overflow-hidden">
        <div className="art-tokenomics-glance size-full bg-cover bg-center bg-no-repeat" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[30px] flex h-[589px] justify-center overflow-x-clip">
        <div className="w-[1120px] shrink-0 bg-bg-page blur-[45px]" />
      </div>
      <Container className="relative flex justify-center py-20">
        <InfoCard shadow className="w-full max-w-[62.5rem] p-6 sm:p-10">
          <div className="flex flex-col gap-8 md:flex-row">
            <div className="flex items-start gap-8">
              <GlanceIcon />
              <div className="md:w-[280px]">
                <h2 id="at-a-glance-bzz" className="type-h2 text-text-primary uppercase">
                  {glance.title}
                </h2>
                <p className="type-body-small mt-1 text-text-secondary">{glance.subtitle}</p>
              </div>
            </div>
            <Fixed {...glance.supply} />
            <Fixed {...glance.circulating} notesWidth="md:max-w-[174px]" />
          </div>
          <hr className="mt-7 border-line-default" />
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {glance.uses.map((use, i) => (
              <li key={use.title} className="flex flex-col gap-6">
                <div>
                  <h3 className="type-h3 text-text-primary">{use.title}</h3>
                  <p className="type-body-small mt-4 text-text-secondary">{use.text}</p>
                </div>
                <Live {...use.figure} state={states[i]} />
              </li>
            ))}
          </ul>
        </InfoCard>
      </Container>
    </section>
  );
}
