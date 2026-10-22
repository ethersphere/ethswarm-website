import Link from "@/components/Link";
import { SectionHead } from "@/components/blog/PostRows";
import { Container } from "@/components/layout/Container";
import { topics } from "@/data/papers";

/*
 * "Document library" (7127:4598), on paper like the rest of the Reading Room: one band per
 * topic, its name as a section head and its line in the left column, its papers on the
 * right as rows (title, authors and date, the paper's line). The title opens the paper's
 * page. The search field above the list ("Search inside papers") is not built yet
 * (docs/missing-content.md).
 */
export function Library() {
  return (
    <div className="overflow-x-clip bg-paper-bg">
      <Container className="flex flex-col gap-20 pt-14 pb-24">
        {topics.map((topic) => (
          <section key={topic.id} id={topic.id} aria-labelledby={`${topic.id}-title`} className="scroll-mt-16">
            <SectionHead id={`${topic.id}-title`}>{topic.title}</SectionHead>
            <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:gap-10">
              <p className="type-body-small text-paper-text-muted lg:w-[296px] lg:shrink-0">{topic.text}</p>
              <ul className="min-w-0 flex-1 divide-y divide-paper-line-default">
                {topic.papers.map((paper) => (
                  <li key={paper.slug} className="group relative py-6 first:pt-0 last:pb-0">
                    <h3 className="type-h3 max-w-[47.5rem] text-paper-text-primary">
                      <Link href={`/papers/${paper.slug}/`} className="after:absolute after:inset-0 group-hover:underline">
                        {paper.title}
                      </Link>
                    </h3>
                    <p className="type-label-value mt-2 text-paper-text-muted">
                      {paper.byline ?? paper.authors}
                      <span aria-hidden="true" className="mx-2.5 inline-block size-[3px] translate-y-[-3px] rounded-full bg-paper-text-muted" />
                      <span className="sr-only">, </span>
                      {paper.date}
                    </p>
                    <p className="type-body mt-2.5 max-w-[47.5rem] text-paper-text-secondary">{paper.line}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </Container>
    </div>
  );
}
