import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { privacy } from "@/data/inside-swarm";
import { MediaSlot } from "@/components/sections/MediaSlot";

/* "Privacy by design" (Figma 7649:10073): three primitives, each beside its animation slot, and a note. */
export function Privacy() {
  return (
    <section className="py-20" aria-labelledby="privacy-by-design">
      <Container>
        <div className="max-w-[42.375rem]">
          <SectionHeading id="privacy-by-design" label={privacy.label} title={privacy.title} />
          <p className="type-body mt-8 max-w-[39.2rem] text-text-secondary">{privacy.text}</p>
        </div>
        <ul className="mt-16 divide-y divide-line-read">
          {privacy.items.map((item, i) => (
            <li key={item.label} className={i === 0 ? "flex flex-col gap-10 pb-12 lg:flex-row lg:gap-20" : "flex flex-col gap-10 py-12 lg:flex-row lg:gap-20"}>
              <div className="lg:w-[500px] lg:shrink-0">
                <p className="type-label text-text-secondary">{item.label}</p>
                <h3 className="type-h3 mt-3 text-text-primary">{item.title}</h3>
                <p className="type-body mt-3 text-text-secondary">{item.text}</p>
              </div>
              <div className="flex-1">
                <MediaSlot media={item.media} animation={item.animation} />
              </div>
            </li>
          ))}
        </ul>
        <p className="type-body-small mt-6 max-w-[552px] border-l border-green-name px-4 py-2.5 text-text-secondary max-md:py-0">{privacy.note}</p>
      </Container>
    </section>
  );
}
