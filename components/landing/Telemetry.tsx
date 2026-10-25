import { Container } from "@/components/layout/Container";
import type { Sla, SlaFigure } from "@/lib/sla/load";

const percent = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const speed = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/*
 * Where each of the field's 24 bars starts, as a share of the field's width: the frames' one
 * irregular spacing at every width (7669:10582, 8113:5432, 8034:5264), so the field reads as a
 * record rather than a comb.
 */
const BARS = [
  0, 4.5, 8.12, 12.95, 16.24, 21.01, 25.37, 28.79, 33.36, 37.92, 41.41, 46.04, 49.4, 54.3, 58.59, 62.08, 66.58, 71.21, 74.63, 79.33,
  82.75, 87.52, 91.95, 95.57,
];

/*
 * The field above a figure (Andrea, #60, 25 Oct, correcting #29 and #33): 24 bars of one height, a
 * texture that says "measured all along", not a chart; the figure beneath carries the data. It is
 * as wide as its column's widest line, and adds no width of its own. Bars 1.5 × 20 on the field's
 * foot, 1.3 × 8 at 390; the whole field at 70%.
 */
function Field() {
  return (
    <div aria-hidden="true" className="relative h-[26px] w-full opacity-70 max-md:h-2">
      {BARS.map((left) => (
        <span key={left} className="telemetry-bar absolute bottom-0 h-5 w-[1.5px] max-md:h-2 max-md:w-[1.3px]" style={{ left: `${left}%` }} />
      ))}
    </div>
  );
}

function Figure({ figure, label, format }: { figure: SlaFigure | null; label: string; format: (value: number) => string }) {
  return (
    <div className="w-[180px] max-lg:w-auto max-lg:min-w-0">
      <div className="flex w-fit flex-col gap-2 max-lg:gap-1 max-md:w-full">
        {figure ? <Field /> : <div aria-hidden="true" className="h-[26px] max-md:h-2" />}
        <p className="type-figure text-text-primary">
          {figure ? (
            <>
              {format(figure.value)}
              <span className="type-figure-unit leading-none text-text-secondary">{figure.unit === "%" ? "%" : ` ${figure.unit}`}</span>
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
    </div>
  );
}

/*
 * "Last 24 hours" (Figma 7669:10575): network service levels from sla.ethswarm.org,
 * captured when the site is built (lib/sla/load.ts), so they are as old as the last deploy.
 * The time they were measured is not shown: the frames have none (Gasper, 24 Oct); it is in
 * the data (`sla.measuredAt`) if a design places it. On a failed fetch each figure is a dash, marked unavailable.
 *
 * At 1440 the band sits on a 58% scrim under the tapering 1300 rule, 6 above its top (#60). At 768
 * (LANDING · 768 8113:5419) no scrim: one full-width tapering rule, the three figures in equal
 * columns 25 apart. At 390 (8034:5256) it follows the copy on black: the same rule, three 106
 * columns 12 apart, each field → figure → label, and no "Last 24 hours" line (the field says it).
 */
export function Telemetry({ sla }: { sla: Sla }) {
  return (
    <div className="absolute inset-x-0 bottom-0 h-[156px] max-lg:h-[114px] max-md:h-auto">
      <div aria-hidden="true" className="telemetry-band absolute inset-0 max-lg:hidden" />
      <div aria-hidden="true" className="telemetry-well absolute inset-x-0 top-px h-8 max-lg:hidden" />
      <div aria-hidden="true" className="tapering-rule absolute inset-x-0 top-0 h-[1.5px]! lg:hidden" />
      <div aria-hidden="true" className="long-rule absolute top-[-6px] left-0 w-[90.28%] max-lg:hidden" />
      <Container className="relative pt-4 max-lg:pt-2 max-md:py-[15px]">
        <h2 className="type-label text-text-primary max-md:sr-only">Last 24 hours</h2>
        <div className="mt-2 flex gap-x-14 max-lg:mt-1 max-lg:grid max-lg:grid-cols-3 max-lg:gap-x-[25px] max-md:mt-0 max-md:gap-x-3">
          <Figure figure={sla?.download ?? null} label="Download availability" format={(v) => percent.format(v)} />
          <Figure figure={sla?.upload ?? null} label="Upload availability" format={(v) => percent.format(v)} />
          <Figure figure={sla?.speed ?? null} label="Download speed" format={(v) => speed.format(v)} />
        </div>
      </Container>
    </div>
  );
}
