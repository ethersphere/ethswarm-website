import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SCALE_MAX, scaleMarks, tiers } from "@/data/grants";
import { cn } from "@/utils/cn";

const percent = (usd: number) => `${(usd / SCALE_MAX) * 100}%`;
/** Starter, Builder, Booster: the bar brightens with the tier. */
const barTone = ["bg-light-edge/50", "bg-light-edge/75", "bg-light-edge"];

/*
 * The funding scale (Figma 7558:2183), drawn to scale: the axis runs 0 to 10,000 USD
 * across the column and each tier's bar sits on it from its lowest to its highest grant,
 * 3px clear of the marks. Positions are percentages of the axis, so it stays
 * proportional at any width.
 */
function FundingScale() {
  return (
    <div aria-hidden="true" className="relative h-11">
      <div className="absolute inset-x-0 top-3 h-px bg-line-default" />
      {tiers.map((tier, i) => (
        <div
          key={tier.name}
          className={cn("absolute top-[11px] h-[3px]", barTone[i])}
          style={{ left: `calc(${percent(tier.from)} + 3px)`, right: `calc(${percent(SCALE_MAX - tier.to)} + 3px)` }}
        />
      ))}
      {scaleMarks.map((mark) => {
        const first = mark.at === 0;
        const last = mark.at === SCALE_MAX;
        return (
          <div key={mark.at} className="absolute top-0 h-full" style={last ? { right: 0 } : { left: percent(mark.at) }}>
            <div className={cn("absolute top-[9px] h-[7px] w-px bg-line-strong", last ? "right-0" : "left-0")} />
            <p className={cn("type-caption absolute top-6 whitespace-nowrap text-text-muted", first ? "left-0" : last ? "right-0" : "-translate-x-1/2")}>
              {mark.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}

/*
 * "Grant tiers" (Figma 7558:2175).
 *
 * At 390 (8100:5366, #56) the tier gets a title: its name on H3 in Vend Sans Light, sentence
 * case, text/primary (the label style it has at 1440 is the REQUIRES line's, so it read as
 * metadata); the amount stays the loudest thing. 64 between tiers, and REQUIRES keeps a 96 rule
 * of its own instead of the full-width one, which at 342 reads as a new group.
 */
export function Tiers() {
  return (
    <section className="relative border-t border-line-read bg-bg-page" aria-labelledby="grant-tiers">
      <Container className="py-20">
        <SectionHeading id="grant-tiers" label="Grant tiers" title="Three tiers, one standard" />
        <p className="type-body mt-9 max-w-[46.9375rem] text-text-secondary">
          All grants are evaluated on substance — the quality of the idea, clarity of scope, and fit with the Swarm ecosystem. The
          tier determines the funding range and the expected stage of your project at application.
        </p>

        <div className="mt-16">
          <FundingScale />
          <ul className="mt-12 grid gap-x-8 gap-y-12 max-md:gap-y-16 md:grid-cols-3">
            {tiers.map((tier) => (
              <li key={tier.name}>
                <h3 className="flex flex-col gap-2">
                  <span className="type-label text-text-muted max-md:type-h3 max-md:font-[300] max-md:tracking-normal max-md:normal-case max-md:text-text-primary">{tier.name}</span>
                  <span className="type-h2 text-text-primary">{tier.range}</span>
                </h3>
                <p className="type-body-small mt-6 text-text-secondary md:min-h-30">{tier.text}</p>
                <p className="type-label mt-6 text-text-muted">Requires</p>
                <ul className="type-body-small requires-rule mt-3 flex flex-col gap-2 border-t border-line-strong pt-3 text-text-primary">
                  {tier.requires.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
