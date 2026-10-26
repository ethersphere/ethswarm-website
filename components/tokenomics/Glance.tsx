import { Container } from "@/components/layout/Container";
import { LiveFigure } from "@/components/LiveFigure";
import { GlanceIcon } from "@/components/sections/GlanceIcon";
import { GlanceField768 } from "@/components/sections/GlanceField768";
import { InfoCard } from "@/components/sections/InfoCard";
import { glance } from "@/data/tokenomics";
import type { LiveState } from "@/lib/live/fetch";
import { rewardStats, storagePrice } from "@/lib/live/sources";
import { useLive } from "@/lib/live/useLive";

const bzz = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function Fixed({ label, value, notes }: { label: string; value: string; notes: string[] }) {
  return (
    <div>
      <p className="type-label text-green-name">{label}</p>
      <p className="type-h3 mt-2 text-text-primary">{value}</p>
      <div className="type-body-small mt-1 space-y-1 text-text-secondary">
        {notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
    </div>
  );
}

/*
 * A live figure on the card: a dash while loading (and with JavaScript off), the value when
 * it arrives, a dash marked unavailable on failure. No "live" dot: the dash alone is the
 * placeholder (Andrea, #25, 20 Oct; don't reinstate it). `state` is absent where no source
 * is wired yet (bandwidth price).
 */
function Live({ label, unit, source, state }: { label: string; unit: string; source: string; state?: LiveState<number> }) {
  const status = state?.status ?? "error";
  return (
    <div>
      <p className="type-label text-green-name">{label}</p>
      <p className="type-h3 mt-2 text-text-primary">
        <LiveFigure state={state ?? { status: "error" }} format={(v) => bzz.format(v)} className="min-w-[1ch]" /> {unit}
      </p>
      <p className="type-body-small mt-1 flex flex-wrap items-center gap-x-2 text-text-secondary">
        {source}
        {status === "error" && <span className="text-text-muted">· unavailable</span>}
      </p>
    </div>
  );
}

/*
 * "At a glance — BZZ" (Figma 7871:13419): the information card over the dot field. Total
 * supply and Circulating are fixed text; storage price and the redistribution pot are read
 * from swarmscan in the browser, as on the current Get BZZ page.
 *
 * At 390 (8079:9512, #49) the card sits 32 under the hero, its groups 24 apart. At 768 the field and
 * falloff are the shared ones (GlanceField768).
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
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-2.5 h-[629px] overflow-hidden md:max-lg:hidden">
        <div className="art-tokenomics-glance size-full bg-cover bg-center bg-no-repeat" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[30px] flex h-[589px] justify-center overflow-x-clip md:max-lg:hidden">
        <div className="w-[1120px] shrink-0 bg-bg-page blur-[45px]" />
      </div>
      <GlanceField768 />
      <Container className="relative flex justify-center py-20 max-md:pt-8!">
        <InfoCard shadow className="w-full max-w-[62.5rem] p-6 sm:p-10">
          {/* The header sits on the same three columns as the blocks below (40 / 357 / 675). */}
          {/* At 768 (8136:6207, Andrea #74) the title runs across the card and the two figures sit under it, 32 apart. */}
          <div className="grid gap-8 max-md:gap-6 md:grid-cols-3 md:max-lg:grid-cols-2">
            <div className="flex items-start gap-4 md:max-lg:col-span-2">
              <GlanceIcon />
              <div className="min-w-0">
                <h2 id="at-a-glance-bzz" className="type-h2 text-text-primary uppercase">
                  {glance.title}
                </h2>
                <p className="type-body-small mt-1 text-text-secondary">{glance.subtitle}</p>
              </div>
            </div>
            <Fixed {...glance.supply} />
            <Fixed {...glance.circulating} />
          </div>
          <hr className="mt-7 border-line-default" />
          <ul className="mt-8 grid gap-8 max-md:mt-4 max-md:gap-6 md:grid-cols-3">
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
