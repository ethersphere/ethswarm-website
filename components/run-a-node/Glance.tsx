import { Container } from "@/components/layout/Container";
import { GlanceIcon } from "@/components/sections/GlanceIcon";
import { GlanceField768 } from "@/components/sections/GlanceField768";
import { InfoCard } from "@/components/sections/InfoCard";
import { Pill } from "@/components/sections/Pill";
import { glance } from "@/data/run-a-node";

function Item({ title, text, className }: { title: string; text: string; className?: string }) {
  return (
    <li className={className}>
      <h4 className="type-h3 text-text-primary">{title}</h4>
      <p className="type-body-small mt-2 text-text-secondary">{text}</p>
    </li>
  );
}

/*
 * "At a glance — Running a node" (Figma 7802:6866): the information card over the dot
 * field, with page black blurred behind the card so the field darkens near it.
 *
 * At 390 (8090:10425, #52) the card sits 32 under the hero and runs tighter: 16 between the
 * header's parts and around the divider, the "Why" pairs 24 apart as the desktop rows, and the
 * chips 8 apart, "Always-on machine" moved up beside "~30 GB storage" so they pack in three rows.
 */
export function Glance() {
  return (
    <section className="relative overflow-x-clip" aria-labelledby="running-a-node-at-a-glance">
      {/* The field runs 60px up under the hero and stops at the section's foot. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[60px] bottom-0 overflow-hidden md:max-lg:hidden">
        <div className="art-run-glance h-[985px] bg-cover bg-center bg-no-repeat" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[30px] flex h-[863px] justify-center overflow-x-clip md:max-lg:hidden">
        <div className="w-[1120px] shrink-0 bg-bg-page blur-[45px]" />
      </div>
      <GlanceField768 />
      <Container className="relative flex justify-center py-20 max-md:pt-8!">
        <div aria-hidden="true" className="vertical-rule absolute top-[-70px] left-[96.64%] hidden h-[944px] xl:block" />
        <InfoCard shadow className="w-full max-w-[62.5rem] p-6 sm:p-10">
          <div className="flex flex-col gap-6 max-md:gap-4 md:flex-row md:gap-8">
            <div className="flex items-start gap-8 max-md:gap-4">
              <GlanceIcon />
              <h2 id="running-a-node-at-a-glance" className="type-h2 text-text-primary md:w-[220px]">
                {glance.title}
              </h2>
            </div>
            <p className="type-body-small min-w-0 flex-1 text-text-secondary">{glance.intro}</p>
          </div>
          <hr className="mt-8 border-line-default max-md:mt-4" />

          <h3 className="type-label mt-8 text-green-name max-md:mt-[15px]">{glance.does.label}</h3>
          <ul className="mt-2 grid gap-8 max-md:gap-6 md:grid-cols-2">
            {glance.does.items.map((item) => (
              <Item key={item.title} {...item} />
            ))}
          </ul>

          <h3 className="type-label mt-8 text-green-name">{glance.why.label}</h3>
          {/* At 390 the two columns stack column by column, as the frame reads them (8090:10425): the
              left column's pair first, then the right's. */}
          <ul className="mt-2 grid gap-x-8 gap-y-4 max-md:[&>li:nth-child(2)]:mt-2 md:grid-cols-2">
            {glance.why.items.map((item, i) => (
              <Item key={item.title} {...item} className={i === 1 ? "max-md:order-1" : i === 3 ? "max-md:order-2" : undefined} />
            ))}
          </ul>

          <h3 className="type-label mt-8 text-green-name">{glance.minimum.label}</h3>
          <ul className="mt-2 flex flex-wrap gap-4 max-lg:mt-3 max-lg:gap-2 max-md:mt-4">
            {glance.minimum.chips.map((chip, i) => (
              <li key={chip.label} className={i === 1 ? "max-md:order-1" : i === 3 ? "max-md:order-2" : undefined}>
                <Pill>
                  {"short" in chip ? (
                    <>
                      <span className="max-md:hidden">{chip.label}</span>
                      <span className="md:hidden">{chip.short}</span>
                    </>
                  ) : (
                    chip.label
                  )}
                </Pill>
              </li>
            ))}
          </ul>
        </InfoCard>
      </Container>
    </section>
  );
}
