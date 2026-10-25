import { CategoryBrowser } from "@/components/collaborations/CategoryBrowser";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { categories } from "@/data/collaborations";

/* "What's being built" (Figma 7523:2937). */
export function Projects() {
  return (
    <section className="-mt-px border-t border-line-read" aria-labelledby="whats-being-built">
      <Container className="py-20">
        <div className="flex flex-col gap-6 max-md:gap-0 lg:flex-row lg:items-start lg:justify-between">
          <SectionHeading id="whats-being-built" label="What’s being built" title="Projects by use case" />
          <p className="type-body max-w-[36.25rem] text-text-secondary">
            Projects grouped by the Swarm capability they put to work. The use case labels show where real-world demand is
            concentrated.
          </p>
        </div>
        <div className="mt-[50px] max-md:mt-16">
          <CategoryBrowser categories={categories} />
        </div>
      </Container>
    </section>
  );
}
