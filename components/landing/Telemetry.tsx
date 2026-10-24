import { Container } from "@/components/layout/Container";
import type { Sla, SlaFigure } from "@/lib/sla/load";

const percent = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const speed = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const stamp = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" });

/*
 * One bar per SLA reading of the last 24 hours (four, 6 hours apart), 1.5px wide across the
 * figure's 180px (7669:10639); a missing reading stays empty. The frame draws 24 hourly bars,
 * but the server has no hourly values (Andrea, #29: four real readings).
 */
function Bars({ bars }: { bars: number[] }) {
  return (
    <div aria-hidden="true" className="flex h-[26px] w-[180px] items-end justify-between max-md:order-last max-md:h-2.5 max-md:w-[102px] max-md:max-w-full">
      {bars.map((height, i) => (
        <span key={i} className="telemetry-bar w-[1.5px]" style={{ height: `${Math.max(0, Math.min(1, height)) * 100}%` }} />
      ))}
    </div>
  );
}

function Figure({ figure, label, format }: { figure: SlaFigure | null; label: string; format: (value: number) => string }) {
  return (
    <div className="flex w-[180px] flex-col gap-2 max-md:w-auto max-md:min-w-0 max-md:flex-1 max-md:gap-0.5">
      {figure ? <Bars bars={figure.bars} /> : <div aria-hidden="true" className="h-[26px] max-md:order-last max-md:h-2.5" />}
      <p className="type-figure text-text-primary">
        {figure ? (
          <>
            {format(figure.value)}
            <span className="type-figure-unit max-md:leading-none max-md:text-text-secondary">{figure.unit === "%" ? "%" : ` ${figure.unit}`}</span>
          </>
        ) : (
          <span title="Unavailable">—</span>
        )}
      </p>
      <p className="type-figure-label text-text-secondary max-md:w-min">
        {label}
        {!figure && <span className="text-text-muted"> · unavailable</span>}
      </p>
    </div>
  );
}

/*
 * "Last 24 hours" (Figma 7669:10575): network service levels from sla.ethswarm.org,
 * captured when the site is built (lib/sla/load.ts) and labelled with that time, since
 * they are not live. On a failed fetch each figure is a dash, marked unavailable.
 *
 * At 390 (8034:5256) the band follows the copy on black: no well, one rule along its top, the
 * three figures in one row (value, then its label on two lines, then its bars). The frame
 * draws 24 bars per figure; we have four readings, so four bars across the same 102.
 */
export function Telemetry({ sla }: { sla: Sla }) {
  return (
    <div className="absolute inset-x-0 bottom-0 h-[156px] max-md:h-auto">
      <div aria-hidden="true" className="telemetry-band absolute inset-0 max-md:hidden" />
      <div aria-hidden="true" className="telemetry-well absolute inset-x-0 top-px h-8 max-md:hidden" />
      <div aria-hidden="true" className="tapering-rule absolute inset-x-0 top-0 h-[1.5px]! max-md:h-0.5!" />
      <div aria-hidden="true" className="long-rule absolute top-[-6px] left-0 w-[90.28%] max-md:hidden" />
      <Container className="relative pt-4 max-md:pt-3 max-md:pb-3">
        <h2 className="type-label text-text-primary max-md:type-figure-label">
          Last 24 hours
          {sla && (
            <span className="type-caption ml-3 text-text-muted normal-case max-md:type-figure-label max-md:ml-2 max-md:normal-case">
              to {stamp.format(new Date(sla.measuredAt))} UTC
            </span>
          )}
        </h2>
        <div className="mt-2 flex flex-wrap gap-x-14 gap-y-4 max-md:mt-1 max-md:flex-nowrap max-md:gap-2.5">
          <Figure figure={sla?.download ?? null} label="Download availability" format={(v) => percent.format(v)} />
          <Figure figure={sla?.upload ?? null} label="Upload availability" format={(v) => percent.format(v)} />
          <Figure figure={sla?.speed ?? null} label="Download speed" format={(v) => speed.format(v)} />
        </div>
      </Container>
    </div>
  );
}
