import { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { bee } from "@/data/inside-swarm";

/* "The Bee client" (Figma 7649:9948): the real schematic, at the size it is used (1032x600). */
export function Bee() {
  return (
    <section className="py-30" aria-labelledby="the-bee-client">
      <Container>
        <SectionHeading id="the-bee-client" label={bee.label} title={bee.title} />
        <p className="type-body mt-8 max-w-[37.5rem] text-text-secondary">{bee.text}</p>
        <img
          src={sitePath("/images/inside-swarm/bee-schematic.webp")}
          alt="Bee at the centre of the network, with the primitives it implements around it: SWAP, content addressing, feeds, erasure coding, access control (ACT), postage stamps, PSS and GSOC."
          width={1032}
          height={600}
          loading="lazy"
          className="mt-16 h-auto w-full lg:px-16"
        />
      </Container>
    </section>
  );
}
