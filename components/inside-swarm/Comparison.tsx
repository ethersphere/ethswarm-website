import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { comparison } from "@/data/inside-swarm";
import { cn } from "@/utils/cn";

/*
 * "How Swarm differs" (Figma 7649:10133): Swarm against IPFS, Filecoin and Arweave, feature by feature.
 *
 * At 390 (8034:6817; Andrea, #48) the ledger is redesigned for the narrow screen: the feature
 * column is pinned and shortened (128, from the screen's edge) with a rule marking it, the
 * project columns (115, 20 apart) scroll sideways beneath it, the right edge fades and a muted
 * double chevron at the top right says there is more (the feature column's longer labels
 * shortened: "Incentive to store"); the table stops at the 24 margin, with
 * 70 of room after the last column, and no rules between the rows.
 */
export function Comparison() {
  return (
    <section className="relative py-20" aria-labelledby="how-swarm-differs">
      <div aria-hidden="true" className="vertical-rule absolute top-[294px] left-[calc(50%+580px)] hidden h-[944px] xl:block" />
      <Container>
        <div className="max-w-[42.5rem]">
          <SectionHeading id="how-swarm-differs" label={comparison.label} title={comparison.title} />
          <p className="type-body mt-8 max-w-[627px] text-text-secondary">{comparison.text}</p>
        </div>
        <div aria-hidden="true" className="-mx-gutter mt-16 h-px bg-line-read md:hidden" />
        <div className="relative mt-16 max-md:-ml-gutter max-md:mt-8">
          <div aria-hidden="true" className="index-fade pointer-events-none absolute inset-y-0 right-0 z-20 w-[70px] [--spacing-gutter:0px] md:hidden" />
          {/* the pinned column's rule: from the band's line, fading out down the table (8034:6817) */}
          <div aria-hidden="true" className="pinned-rule pointer-events-none absolute -top-8 bottom-0 left-32 z-20 w-px md:hidden" />
          <svg viewBox="0 0 20 16" fill="none" aria-hidden="true" className="absolute top-0 right-0 z-30 h-4 w-5 text-text-secondary md:hidden">
            <path d="M.5.5 7.5 8 .5 15.5" stroke="currentColor" strokeOpacity="0.4" />
            <path d="M12.5.5 19.5 8l-7 7.5" stroke="currentColor" strokeOpacity="0.8" />
          </svg>
          <div className="overflow-x-auto scrollbar-none">
            <div className="max-md:w-max max-md:pr-[70px]">
              <div aria-hidden="true" className="tapering-rule min-w-[1160px] max-md:hidden md:max-lg:min-w-0" />
              {/* At 768 (8119:10662; Andrea, #66) the table fits the column without scrolling: the feature in 112, the four
                  projects sharing the rest, 16 apart. */}
              <table className="w-full min-w-[1160px] table-fixed border-collapse text-left max-md:w-[668px] max-md:min-w-0 md:max-lg:min-w-0">
                <thead>
                  <tr>
                    <td className="w-[312px] pr-8 md:max-lg:w-32 md:max-lg:pr-4 max-md:sticky max-md:left-0 max-md:z-10 max-md:w-32 max-md:bg-bg-page max-md:pr-0" />
                    {comparison.columns.map((column, i) => (
                      <th key={column} scope="col" className={cn("type-label w-[212px] py-4 pr-8 font-medium md:max-lg:w-auto md:max-lg:pr-4 md:max-lg:last:pr-0 max-md:w-[135px] max-md:pt-0 max-md:pr-0 max-md:pb-3 max-md:pl-5", i === 0 ? "text-text-primary" : "text-text-muted")}>
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-default border-t border-transparent [border-image:linear-gradient(90deg,var(--color-light-edge),var(--color-light-glint))_1] max-md:divide-y-0 max-md:border-t-0">
                  {comparison.rows.map((row) => (
                    <tr key={row.feature}>
                      <th
                        scope="row"
                        className="type-body py-5 pr-8 align-top font-normal text-text-primary md:max-lg:pr-4 max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-bg-page max-md:py-3 max-md:pr-0 max-md:pl-gutter"
                      >
                        {"short" in row && row.short ? (
                          <>
                            <span className="max-md:hidden">{row.feature}</span>
                            <span className="md:hidden">{row.short}</span>
                          </>
                        ) : (
                          row.feature
                        )}
                      </th>
                      {row.values.map((value, i) => (
                        <td key={i} className={cn("type-body-small py-5 pr-8 align-top md:max-lg:pr-4 md:max-lg:last:pr-0 max-md:py-3 max-md:pr-0 max-md:pl-5", i === 0 ? "text-text-secondary" : "text-text-muted")}>
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div aria-hidden="true" className="tapering-rule min-w-[1160px] max-md:hidden md:max-lg:min-w-0" />
            </div>
          </div>
        </div>
        <p className="type-body-small mt-8 max-w-[643px] border-l border-green-name pl-4 text-text-secondary">{comparison.note}</p>
      </Container>
    </section>
  );
}
