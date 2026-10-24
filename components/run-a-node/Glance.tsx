import { Container } from "@/components/layout/Container";
import { GlanceIcon } from "@/components/sections/GlanceIcon";
import { InfoCard } from "@/components/sections/InfoCard";
import { Pill } from "@/components/sections/Pill";
import { glance } from "@/data/run-a-node";

function Item({ title, text }: { title: string; text: string }) {
  return (
    <li>
      <h4 className="type-h3 text-text-primary">{title}</h4>
      <p className="type-body-small mt-2 text-text-secondary">{text}</p>
    </li>
  );
}

/*
 * "At a glance — Running a node" (Figma 7802:6866): the information card over the dot
 * field, with page black blurred behind the card so the field darkens near it.
 */
export function Glance() {
  return (
    <section className="relative overflow-x-clip" aria-labelledby="running-a-node-at-a-glance">
      {/* The field runs 60px up under the hero and stops at the section's foot. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[60px] bottom-0 overflow-hidden">
        <div className="art-run-glance h-[985px] bg-cover bg-center bg-no-repeat" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[30px] flex h-[863px] justify-center overflow-x-clip">
        <div className="w-[1120px] shrink-0 bg-bg-page blur-[45px]" />
      </div>
      <Container className="relative flex justify-center py-20">
        <div aria-hidden="true" className="vertical-rule absolute top-[-70px] left-[96.64%] hidden h-[944px] xl:block" />
        <InfoCard shadow className="w-full max-w-[62.5rem] p-6 sm:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:gap-8">
            <div className="flex items-start gap-8">
              <GlanceIcon />
              <h2 id="running-a-node-at-a-glance" className="type-h2 text-text-primary md:w-[220px]">
                {glance.title}
              </h2>
            </div>
            <p className="type-body-small min-w-0 flex-1 text-text-secondary">{glance.intro}</p>
          </div>
          <hr className="mt-8 border-line-default" />

          <h3 className="type-label mt-8 text-green-name">{glance.does.label}</h3>
          <ul className="mt-2 grid gap-8 md:grid-cols-2">
            {glance.does.items.map((item) => (
              <Item key={item.title} {...item} />
            ))}
          </ul>

          <h3 className="type-label mt-8 text-green-name">{glance.why.label}</h3>
          <ul className="mt-2 grid gap-x-8 gap-y-4 md:grid-cols-2">
            {glance.why.items.map((item) => (
              <Item key={item.title} {...item} />
            ))}
          </ul>

          <h3 className="type-label mt-8 text-green-name">{glance.minimum.label}</h3>
          <ul className="mt-2 flex flex-wrap gap-4">
            {glance.minimum.chips.map((chip) => (
              <li key={chip.label}>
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
