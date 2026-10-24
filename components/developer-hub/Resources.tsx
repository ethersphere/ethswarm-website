import { Container } from "@/components/layout/Container";
import { ResourceRow } from "@/components/sections/ResourceRow";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { resources } from "@/data/developer-hub";

/*
 * Resources ("Section / Resource list", Background=page-bg): four rows, the destination in a
 * fixed 300 column flush to the right of the content column, which lines the four marks up
 * (implementation note). The frame leaves 160 under the rows.
 */
export function Resources() {
  return (
    <section className="pt-20 pb-40" aria-labelledby="resources">
      <Container>
        <SectionHeading id="resources" label={resources.label} title={resources.title} />
        <ul className="mt-12 divide-y divide-line-default max-md:mt-8">
          {resources.rows.map((row) => (
            <li key={row.name}>
              <ResourceRow resource={row} large className="lg:pr-0" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
