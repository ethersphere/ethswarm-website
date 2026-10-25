import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { steps } from "@/data/grants";
import { cn } from "@/utils/cn";

/** Steps 1 to 4: the path, its ticks and the numbers brighten toward "Submit" (ramp fixed in Figma, 19 Oct). */
const tickTone = ["bg-light-edge/50", "bg-light-edge/65", "bg-light-edge/80", "bg-light-edge"];
const numberTone = ["opacity-35", "opacity-50", "opacity-75", ""];

/* "The process" (Figma 7558:2246): four steps under a path lit toward the last one. At 390 it opens
   on a full-bleed rule, as every section does there (#56). */
export function Process() {
  return (
    <section className="max-md:border-t max-md:border-line-read" aria-labelledby="how-to-apply">
      <Container className="py-20">
        <SectionHeading id="how-to-apply" label="The process" title="How to apply" />
        <p className="type-body mt-9 max-w-[50rem] text-text-secondary">
          The process is designed to surface good work early and reduce wasted effort. Community alignment before a formal
          submission means you get signal on fit before investing time in a full proposal.
        </p>

        <div className="relative mt-16">
          <div aria-hidden="true" className="absolute inset-x-0 top-1 hidden h-px bg-linear-to-r from-light-edge/15 via-light-edge/50 to-light-edge lg:block" />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="relative lg:pt-[29px]">
                <span aria-hidden="true" className={cn("absolute top-0 left-0 hidden h-[9px] w-px lg:block", tickTone[i])} />
                <p className={cn("type-h1 text-text-primary", numberTone[i])}>{String(i + 1).padStart(2, "0")}</p>
                <h3 className="type-h3 mt-3 text-text-primary">{step.title}</h3>
                <p className="type-body-small mt-3 text-text-secondary">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
