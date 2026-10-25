import type { ReactNode } from "react";
import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { fellowshipCovers, supportIncludes } from "@/data/grants";

/*
 * One side of the section. `top` keeps a set height on desktop so both "Requires" line up,
 * and both intros are 340 high so the two lists start level too (Figma, fixed 19 Oct).
 * The Requires text is regular weight, its link not bold: text/secondary with the
 * underline, as drawn (Andrea, 19 Oct).
 */
function Column({ top, requires }: { top: ReactNode; requires: ReactNode }) {
  return (
    <div>
      <div className="lg:min-h-[644px]">{top}</div>
      <p className="type-label mt-12 text-text-muted">Requires</p>
      <div className="type-body requires-rule mt-3 border-t border-line-strong pt-3">{requires}</div>
    </div>
  );
}

/*
 * "Support and Fellowships" (Figma 7558:2351): during a grant, and after one. At 390 (#56) the
 * two halves are 56 apart, each REQUIRES keeps a 96 rule, and the inline Collaborations link
 * grows a 44 hit area around itself (padding on an inline link leaves the lines where they are);
 * the Includes items sit 12 apart, the fellowship bullets' text 28 in from its marker.
 */
export function Support() {
  return (
    <section>
      <div aria-hidden="true" className="horizon-rule" />
      <Container className="grid gap-x-12 gap-y-20 py-20 max-md:gap-y-14 lg:grid-cols-2">
        <Column
          top={
            <>
              <SectionHeading label="Support" title="Working with the Foundation" />
              <div className="type-body mt-9 flex flex-col gap-3 text-text-secondary lg:min-h-[240px]">
                <p>
                  Grant recipients get access to technical support in public community channels, visibility within the ecosystem, and
                  direct contact with core contributors when questions arise.
                </p>
                <p>The Foundation isn&apos;t a co-founder — you own your project and your direction.</p>
              </div>
              <h3 className="type-label mt-12 text-text-muted">Includes</h3>
              <dl className="mt-4 flex flex-col gap-4 max-md:gap-3">
                {supportIncludes.map((item) => (
                  <div key={item.name}>
                    <dt className="type-body text-text-primary">{item.name}</dt>
                    <dd className="type-body-small mt-1 max-w-[30rem] text-text-secondary">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </>
          }
          requires={
            <p className="text-text-secondary">
              <span className="text-text-primary">Grantees are expected to be resourceful.</span> The work is often at the edges of what
              the protocol supports, documentation doesn&apos;t cover every case, and some problems will require figuring things out as
              you go. That&apos;s the nature of building on early infrastructure — and it&apos;s also where the most interesting work
              happens.
            </p>
          }
        />
        <Column
          top={
            <>
              <SectionHeading label="Fellowships" title="Beyond the grant cycle" />
              <div className="type-body mt-9 flex flex-col gap-4 text-text-secondary">
                <p>
                  Fellowships are offered to contributors who have already demonstrated meaningful impact within the ecosystem.
                  They&apos;re not an entry point — they&apos;re for builders committed for the long term whose work the Foundation
                  wants to sustain beyond what a single grant covers.
                </p>
                <p>
                  Fellows work on initiatives the network needs to evolve and grow but that sit outside core protocol development. The
                  expectation is self-sustainability: a fellowship provides support to a certain degree, but the project must continue
                  independently once it ends.
                </p>
              </div>
              <h3 className="type-label mt-12 text-text-muted">Fellowship work typically covers</h3>
              <ul className="type-body-small mt-4 flex flex-col gap-3 text-text-secondary">
                {fellowshipCovers.map((item) => (
                  <li key={item} className="relative pl-4 max-md:pl-7">
                    <span aria-hidden="true" className="absolute top-2.5 left-0 size-1 bg-text-muted" />
                    {item}
                  </li>
                ))}
              </ul>
            </>
          }
          requires={
            <>
              <p className="text-text-primary">
                All fellowship work must be open source. The work should benefit the broader community, not just the fellow&apos;s own
                product.
              </p>
              <p className="mt-3 text-text-secondary">
                Current fellows and their projects are featured on the{" "}
                <Link href="/collaborations" className="underline underline-offset-2 max-md:py-[11.5px]">
                  Collaborations page
                </Link>
                .
              </p>
            </>
          }
        />
      </Container>
    </section>
  );
}
