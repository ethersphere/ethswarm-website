import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { CategoryTabs } from "@/components/sections/CategoryTabs";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { dataMoves } from "@/data/inside-swarm";
import { MediaSlot } from "@/components/sections/MediaSlot";

/*
 * "How data moves in the network" (Figma 7649:9958): five steps behind a step index of
 * "Category tab"s; choosing one shows its step. Without JavaScript the first step shows.
 * At 390 (8034:6543) a carousel: the steps in one scrolling row with a chevron to the next.
 */
export function DataMoves() {
  const [index, setIndex] = useState(0);
  const step = dataMoves.steps[index];
  return (
    <section className="relative py-20" aria-labelledby="how-data-moves-in-the-network">
      <div aria-hidden="true" className="vertical-rule absolute top-[281px] left-[calc(50%+579px)] hidden h-[515px] xl:block" />
      <Container>
        <div className="max-w-[42.5rem]">
          <SectionHeading id="how-data-moves-in-the-network" label={dataMoves.label} title={dataMoves.title} />
          <p className="type-body mt-8 text-text-secondary">{dataMoves.text}</p>
        </div>
        <CategoryTabs narrow="steps" className="mt-12 max-md:mt-6" label="Steps" tabs={dataMoves.steps.map((s) => s.tab)} current={index} onSelect={setIndex} panel="data-moves-step" />
        <div id="data-moves-step" role="tabpanel" aria-live="polite" className="mt-12 flex flex-col gap-10 max-md:mt-6 max-md:gap-6 lg:flex-row lg:gap-20">
          <div className="lg:w-[500px] lg:shrink-0">
            <h3 className="type-h3 text-text-primary">{step.title}</h3>
            {step.text.map((paragraph, i) => (
              <p key={i} className={i === 0 ? "type-body mt-6 text-text-secondary" : "type-body-small mt-4 text-text-secondary"}>
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex-1">
            <MediaSlot media={step.media} animation={step.animation} lit />
          </div>
        </div>
      </Container>
    </section>
  );
}
