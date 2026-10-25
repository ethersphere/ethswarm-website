import { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { bee } from "@/data/inside-swarm";
import { cn } from "@/utils/cn";

const ALT =
  "Bee at the centre of the network, with the primitives it implements around it: SWAP, content addressing, feeds, erasure coding, access control (ACT), postage stamps, PSS and GSOC.";

/* Where each module's name sits in the narrow drawing (8034:6320, 390 x 1317): its top, from the figure's top. */
const TOPS = [171, 299, 443, 587, 747, 891, 1035, 1179];

/*
 * "The Bee client" (Figma 7649:9948): the real schematic, at the size it is used (1032x600).
 *
 * At 390 (8034:6312) a different drawing, not the desktop one scaled down (Andrea, #48): the
 * hub, then a spine with the eight modules alternating off it, four of them redrawn so they
 * read at this size. The drawing is exported without its words; the labels are text on the
 * type system (name, what it is, its steps), the right-hand ones from the spine's right, the
 * left-hand ones ending at its left. The figure is drawn for 390 and centred on narrower screens.
 */
export function Bee() {
  return (
    <section className="overflow-x-clip py-30 max-md:pb-0!" aria-labelledby="the-bee-client">
      <Container>
        <SectionHeading id="the-bee-client" label={bee.label} title={bee.title} />
        <p className="type-body mt-8 max-w-[37.5rem] text-text-secondary md:max-lg:mt-3">{bee.text}</p>
        <img
          src={sitePath("/images/inside-swarm/bee-schematic.webp")}
          alt={ALT}
          width={1032}
          height={600}
          loading="lazy"
          className="mt-16 h-auto w-full max-md:hidden md:max-lg:mt-12 lg:px-16"
        />
        <figure className="relative left-1/2 mt-14 h-[1317px] w-[390px] -translate-x-1/2 md:hidden">
          <img src={sitePath("/images/inside-swarm/bee-schematic-390.webp")} alt={ALT} width={390} height={1317} loading="lazy" className="absolute inset-0" />
          {bee.modules.map((m, i) => {
            const right = i % 2 === 0;
            return (
              <div key={m.name} aria-hidden="true" className={cn("absolute flex flex-col", right ? "left-[206px] items-start" : "right-[208px] items-end text-right")} style={{ top: TOPS[i] }}>
                <p className="type-label text-text-primary">{m.name}</p>
                <p className="type-caption mt-1 text-text-secondary uppercase">{m.what}</p>
                <ul className="mt-3.5">
                  {m.steps.map((step) => (
                    <li key={step} className={cn("type-caption", step === m.lit ? "text-green-name" : "text-text-muted")}>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </figure>
      </Container>
    </section>
  );
}
