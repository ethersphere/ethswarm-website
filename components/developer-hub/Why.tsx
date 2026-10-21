import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { TextLink } from "@/components/sections/TextLink";
import { why } from "@/data/developer-hub";

/*
 * "Why build here" (Figma 7802:7023): the heading and intro, four capabilities two by two,
 * each with its docs link on a shared line at the foot of its row, and the "Test without
 * risk" note under a 2px green rule. The six artwork layers on this section are switched
 * off in the frame and not part of this build (implementation note).
 */
export function Why() {
  return (
    <section className="py-20" aria-labelledby="why-build-here">
      <Container>
        <SectionHeading id="why-build-here" label={why.label} title={why.title} />
        <p className="type-body mt-12 max-w-[556px] text-text-secondary">{why.text}</p>
        <ul className="mt-12 grid gap-x-12 gap-y-[57px] md:grid-cols-2">
          {why.features.map((feature) => (
            <li key={feature.label} className="flex flex-col">
              <p className="type-label text-text-muted">{feature.label}</p>
              <h3 className="type-h3 mt-1 text-text-secondary">{feature.title}</h3>
              <p className="type-body mt-4 text-text-secondary">{feature.text}</p>
              <div className="mt-auto flex pt-[15px]">
                <TextLink label={feature.link.label} href={feature.link.href} />
              </div>
            </li>
          ))}
        </ul>
        <aside className="mt-[57px] border-l-2 border-green-name pl-3.5">
          <p className="type-label text-text-muted">{why.note.label}</p>
          <p className="type-body-small mt-1 text-text-secondary">{why.note.text}</p>
        </aside>
      </Container>
    </section>
  );
}
