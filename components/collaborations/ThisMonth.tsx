import { Container } from "@/components/layout/Container";
import { InfoCard } from "@/components/sections/InfoCard";
import { thisMonth } from "@/data/collaborations";

/*
 * "This month in the ecosystem" (Figma 7523:2822). The dot field runs full bleed behind
 * the section and ends on a straight cut at the seam below: that cut is deliberate, so
 * it is not faded out. The field is drawn for this section's height (629px).
 *
 * At 390 (8079:8090, #49) the card sits 32 under the hero and runs tighter: 24 in, the items
 * 48 apart.
 */
export function ThisMonth() {
  return (
    <section className="relative overflow-x-clip" aria-labelledby="this-month">
      <div aria-hidden="true" className="art-dots-month pointer-events-none absolute inset-0 bg-cover bg-bottom bg-no-repeat" />
      {/* Page black behind the card, so the field darkens near it (7523:2824). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-5 bottom-5 flex justify-center overflow-x-clip">
        <div className="w-[1120px] shrink-0 bg-bg-page/80 blur-[45px]" />
      </div>
      <Container className="relative flex justify-center py-20 max-md:pt-8!">
        <div aria-hidden="true" className="vertical-rule absolute top-[-21px] left-[96.64%] hidden h-[808px] xl:block" />
        <InfoCard shadow className="w-full max-w-[62.5rem] px-6 py-10 max-md:pt-6 max-md:pb-[23px] sm:px-10 sm:py-[52px]">
          {/* Section-heading size in the brightest text (#19): the card announces itself first. */}
          <h2 id="this-month" className="type-h2 text-text-primary">
            This month in the ecosystem
          </h2>
          <hr className="mt-6 border-line-default max-md:mt-4" />
          <ul className="mt-6 grid gap-x-16 gap-y-10 max-md:mt-[17px] max-md:gap-y-12 md:grid-cols-2">
            {thisMonth.map((item) => (
              <li key={item.name}>
                <p className="type-label text-green-name">{item.topic}</p>
                <h3 className="type-h3 mt-2 text-text-primary">{item.name}</h3>
                <p className="type-body-small mt-2 text-text-secondary">{item.text}</p>
              </li>
            ))}
          </ul>
        </InfoCard>
      </Container>
    </section>
  );
}
