import { Container } from "@/components/layout/Container";
import { GlanceIcon } from "@/components/sections/GlanceIcon";
import { InfoCard } from "@/components/sections/InfoCard";
import { glance } from "@/data/inside-swarm";

/*
 * "Swarm network at a glance" (Figma 7649:9896): the information card over the dot field,
 * the field and its page-black falloff exported as one layer.
 */
export function Glance() {
  return (
    <section className="relative overflow-x-clip" aria-labelledby="swarm-network-at-a-glance">
      <div aria-hidden="true" className="art-inside-glance pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat" />
      <Container className="relative flex justify-center py-20">
        <InfoCard shadow className="w-full max-w-[62.5rem] p-6 sm:p-10">
          <div className="flex items-center gap-4">
            <GlanceIcon />
            <h2 id="swarm-network-at-a-glance" className="type-h2 text-text-primary">
              {glance.title}
            </h2>
          </div>
          <hr className="mt-7 border-line-default" />
          <ul className="mt-8 grid gap-x-8 gap-y-8 md:grid-cols-3">
            {glance.items.map((item) => (
              <li key={item.label}>
                <p className="type-label text-green-name">{item.label}</p>
                <h3 className="type-h3 mt-2 whitespace-pre-line text-text-primary">{item.title}</h3>
                <p className="type-body-small mt-4 text-text-secondary">{item.text}</p>
              </li>
            ))}
          </ul>
        </InfoCard>
      </Container>
    </section>
  );
}
