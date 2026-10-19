import { Container } from "@/components/layout/Container";
import { ResourceRow } from "@/components/sections/ResourceRow";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { tools } from "@/data/run-a-node";

/*
 * "Tools for node operators" (Figma 7802:6987, "Section / Resource list" 7672:6728):
 * boxless resource rows, so it never reads as Where to go next.
 */
export function Tools() {
  return (
    <section aria-labelledby="tools-for-node-operators">
      <Container className="relative py-20">
        <div aria-hidden="true" className="vertical-rule absolute top-[-50px] left-full hidden h-[773px] w-px! xl:block" />
        <SectionHeading id="tools-for-node-operators" label={tools.label} title={tools.title} />
        <p className="type-body mt-3 max-w-[37.5rem] text-text-secondary">{tools.text}</p>
        <ul className="mt-12 divide-y divide-line-default">
          {tools.rows.map((row) => (
            <li key={row.name}>
              <ResourceRow resource={row} className="lg:pr-0" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
