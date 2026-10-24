import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { CategoryTabs } from "@/components/sections/CategoryTabs";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { TextLink } from "@/components/sections/TextLink";
import { why } from "@/data/developer-hub";
import { cn } from "@/utils/cn";

/*
 * "Why build here" (Figma 7802:7023): the heading and intro, four capabilities two by two,
 * each with its docs link on a shared line at the foot of its row, and the "Test without
 * risk" note under a 2px green rule. The six artwork layers on this section are switched
 * off in the frame and not part of this build (implementation note).
 *
 * At 390 (8079:8797, #49) the four are a carousel: the step row (as How data moves) chooses
 * one, shown alone with its link under its text; the note 48 below the link.
 */
export function Why() {
  const [current, setCurrent] = useState(0);
  return (
    <section className="py-20" aria-labelledby="why-build-here">
      <Container>
        <SectionHeading id="why-build-here" label={why.label} title={why.title} />
        <p className="type-body mt-12 max-w-[556px] text-text-secondary">{why.text}</p>
        <CategoryTabs
          narrow="steps"
          quiet
          className="mt-12 md:hidden"
          label="Capabilities"
          tabs={why.features.map((f) => f.label)}
          current={current}
          onSelect={setCurrent}
          panel="why-build-here-features"
        />
        <ul id="why-build-here-features" className="mt-12 grid gap-x-12 gap-y-[57px] max-md:mt-6 md:grid-cols-2">
          {why.features.map((feature, i) => (
            <li key={feature.label} className={cn("flex flex-col", i !== current && "max-md:hidden")}>
              <p className="type-label text-text-muted">{feature.label}</p>
              <h3 className="type-h3 mt-1 text-text-secondary">{feature.title}</h3>
              <p className="type-body mt-4 text-text-secondary">{feature.text}</p>
              <div className="mt-auto flex pt-[15px]">
                <TextLink label={feature.link.label} href={feature.link.href} />
              </div>
            </li>
          ))}
        </ul>
        <aside className="mt-[57px] border-l-2 border-green-name pl-3.5 max-md:border-l max-md:pr-4 max-md:pl-4">
          <p className="type-label text-text-muted">{why.note.label}</p>
          <p className="type-body-small mt-1 text-text-secondary">{why.note.text}</p>
        </aside>
      </Container>
    </section>
  );
}
