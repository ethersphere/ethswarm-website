import { Container } from "@/components/layout/Container";
import { GlanceIcon } from "@/components/sections/GlanceIcon";
import { GlanceField768 } from "@/components/sections/GlanceField768";
import { InfoCard } from "@/components/sections/InfoCard";
import { glance } from "@/data/inside-swarm";

/*
 * "Swarm network at a glance" (Figma 7649:9896): the information card over the dot field,
 * the field and its page-black falloff exported as one layer.
 * At 390 (8034:6249) the card reaches 16 from the screen's edges, the entries run as one
 * column 48 apart, and the narrow field sits at its lower left. At 768 (8119:10662; #66) one column
 * in the full card, 24 apart and 32 between the two groups of three, 12 under the rule.
 */
export function Glance() {
  return (
    <section className="relative overflow-x-clip" aria-labelledby="swarm-network-at-a-glance">
      <div aria-hidden="true" className="art-inside-glance pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat md:max-lg:hidden" />
      <GlanceField768 />
      <Container className="relative flex justify-center py-20 max-md:pt-8!">
        <InfoCard shadow className="w-full max-w-[62.5rem] p-6 max-md:-mx-2 max-md:w-[calc(100%+1rem)] sm:p-10">
          <div className="flex items-center gap-4">
            <GlanceIcon />
            <h2 id="swarm-network-at-a-glance" className="type-h2 text-text-primary max-md:max-w-[11.5rem]">
              {glance.title}
            </h2>
          </div>
          <hr className="mt-7 border-line-default max-md:mt-4" />
          <ul className="mt-8 grid gap-x-8 gap-y-8 max-lg:mt-3 max-lg:gap-y-6 max-md:mt-10 max-md:gap-y-12 lg:grid-cols-3">
            {glance.items.map((item, i) => (
              <li key={item.label} className={i === 3 ? "md:max-lg:mt-2" : undefined}>
                <p className="type-label text-green-name">{item.label}</p>
                <h3 className="type-h3 mt-2 whitespace-pre-line text-text-primary max-md:mt-1 max-md:whitespace-normal">{item.title}</h3>
                <p className="type-body-small mt-4 text-text-secondary">{item.text}</p>
              </li>
            ))}
          </ul>
        </InfoCard>
      </Container>
    </section>
  );
}
