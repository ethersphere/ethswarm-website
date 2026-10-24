import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { comparison } from "@/data/inside-swarm";
import { cn } from "@/utils/cn";

/* "How Swarm differs" (Figma 7649:10133): Swarm against IPFS, Filecoin and Arweave, feature by feature. */
export function Comparison() {
  return (
    <section className="relative py-20" aria-labelledby="how-swarm-differs">
      <div aria-hidden="true" className="vertical-rule absolute top-[294px] left-[calc(50%+580px)] hidden h-[944px] xl:block" />
      <Container>
        <div className="max-w-[42.5rem]">
          <SectionHeading id="how-swarm-differs" label={comparison.label} title={comparison.title} />
          <p className="type-body mt-8 max-w-[627px] text-text-secondary">{comparison.text}</p>
        </div>
        <div className="mt-16 overflow-x-auto scrollbar-none">
          <div aria-hidden="true" className="tapering-rule min-w-[1160px]" />
          <table className="w-full min-w-[1160px] table-fixed border-collapse text-left">
            <thead>
              <tr>
                <td className="w-[312px] pr-8" />
                {comparison.columns.map((column, i) => (
                  <th key={column} scope="col" className={cn("type-label w-[212px] py-4 pr-8 font-medium", i === 0 ? "text-text-primary" : "text-text-muted")}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line-default border-t border-transparent [border-image:linear-gradient(90deg,var(--color-light-edge),var(--color-light-glint))_1]">
              {comparison.rows.map((row) => (
                <tr key={row.feature}>
                  <th scope="row" className="type-body py-5 pr-8 align-top font-normal text-text-primary">
                    {row.feature}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={i} className={cn("type-body-small py-5 pr-8 align-top", i === 0 ? "text-text-secondary" : "text-text-muted")}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div aria-hidden="true" className="tapering-rule min-w-[1160px]" />
        </div>
        <p className="type-body-small mt-8 max-w-[643px] border-l border-green-name pl-4 text-text-secondary">{comparison.note}</p>
      </Container>
    </section>
  );
}
