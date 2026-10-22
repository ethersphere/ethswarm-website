import { statSync } from "node:fs";
import { join } from "node:path";
import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import { Cta } from "@/components/Cta";
import Link from "@/components/Link";
import { Masthead } from "@/components/blog/Masthead";
import { SectionHead } from "@/components/blog/PostRows";
import { Container } from "@/components/layout/Container";
import { paperPdf, papers, type Paper } from "@/data/papers";

type Props = { paper: Paper & { topic: string }; size: string };

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: papers.map((p) => ({ params: { slug: p.slug } })),
  fallback: false,
});

/** The PDF's size, read from the file itself so it never drifts from what is served. */
function fileSize(slug: string) {
  const bytes = statSync(join(process.cwd(), "public", paperPdf(slug))).size;
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
}

export const getStaticProps: GetStaticProps<Props, { slug: string }> = async ({ params }) => {
  const paper = papers.find((p) => p.slug === params!.slug)!;
  return { props: { paper, size: fileSize(paper.slug) } };
};

/** "Open the PDF" and the facts above it: version, length, file. */
function Facts({ paper, size }: Props) {
  const facts: [string, string][] = [
    ["Version", paper.version],
    ["Length", `${paper.pages} ${paper.pages === 1 ? "page" : "pages"}`],
    ["File", `PDF, ${size}`],
  ];
  return (
    <div className="border border-paper-line-strong bg-paper-surface p-6">
      <dl className="flex flex-col gap-4">
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt className="type-label text-paper-text-muted">{term}</dt>
            <dd className="type-body mt-1 text-paper-text-primary">{value}</dd>
          </div>
        ))}
      </dl>
      <Cta href={paperPdf(paper.slug)} className="mt-6 w-full">
        Open the PDF
      </Cta>
    </div>
  );
}

/*
 * A paper's page, from the lo-fi frame "paper – detail" (7155:6164), drawn like a blog post:
 * the dot-field masthead with the way back, topic, title and the paper's own subtitle; on
 * paper, the editor's note (where there is one), the abstract and what's inside, beside the
 * facts and "Open the PDF". The frame's cover graphic is still to be designed and is left out.
 */
export default function PaperPage({ paper, size }: Props) {
  return (
    <>
      <Head>
        <title>{`${paper.title} · Swarm`}</title>
        <meta name="description" content={paper.line} />
      </Head>
      <article>
        <Masthead art="post">
          <header className="max-w-[840px]">
            <p className="type-label-value flex flex-wrap items-center gap-x-4 gap-y-1 text-text-secondary">
              <Link href="/papers/" className="hover:text-text-primary">
                <span aria-hidden="true">← </span>Paper Library
              </Link>
              <span aria-hidden="true" className="size-[3px] rounded-full bg-text-muted" />
              <span className="uppercase">{paper.topic}</span>
            </p>
            <h1 className="type-h1 mt-2 text-text-primary">{paper.title}</h1>
            <p className="type-body mt-8 max-w-[36rem] text-text-secondary">
              {paper.subtitle ? `${paper.subtitle} ` : ""}
              {paper.authors}.
            </p>
          </header>
        </Masthead>

        <div className="overflow-x-clip bg-paper-bg">
          <Container className="flex flex-col gap-12 py-20 lg:flex-row lg:items-start lg:gap-[120px]">
            <div className="order-2 flex min-w-0 flex-col gap-14 lg:order-none lg:w-[720px] lg:shrink-0">
              {paper.note && (
                <aside className="border-l-2 border-paper-green-name pl-4">
                  <p className="type-body text-paper-text-secondary">
                    {paper.note.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
                      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
                      return link ? (
                        <Link key={i} href={link[2]} className="text-paper-text-primary underline underline-offset-2 hover:no-underline">
                          {link[1]}
                        </Link>
                      ) : (
                        part
                      );
                    })}
                  </p>
                </aside>
              )}
              <section aria-labelledby="abstract">
                <SectionHead id="abstract">{paper.abstract.own ? "Abstract" : "About this paper"}</SectionHead>
                <div className="mt-6 flex flex-col gap-4">
                  {paper.abstract.text.map((text) => (
                    <p key={text.slice(0, 32)} className="type-body text-paper-text-secondary">
                      {text}
                    </p>
                  ))}
                </div>
              </section>
              {paper.contents.length > 0 && (
                <section aria-labelledby="contents">
                  <SectionHead id="contents">What&apos;s inside</SectionHead>
                  <ol className="mt-6 divide-y divide-paper-line-default border-b border-paper-line-default">
                    {paper.contents.map((part, i) => (
                      <li key={part} className="type-body flex gap-6 py-3.5 text-paper-text-primary">
                        <span className="w-5 shrink-0 text-paper-text-muted tabular-nums">{i + 1}</span>
                        {part}
                      </li>
                    ))}
                  </ol>
                </section>
              )}
            </div>
            <aside className="order-1 lg:sticky lg:top-24 lg:order-none lg:w-[320px] lg:shrink-0">
              <Facts paper={paper} size={size} />
            </aside>
          </Container>
        </div>
      </article>
    </>
  );
}
