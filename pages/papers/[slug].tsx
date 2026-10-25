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

/*
 * Version, length and file between two hairlines, then "Open the PDF" (frame 7155:6164: the
 * row and the button sit under the title, on the dark masthead where the primary action
 * is drawn).
 */
function Facts({ paper, size }: Props) {
  const facts: [string, string][] = [
    ["Version", paper.version],
    ["Length", `${paper.pages} ${paper.pages === 1 ? "page" : "pages"}`],
    ["File", `PDF, ${size}`],
  ];
  return (
    <div className="mt-8 max-w-[36rem]">
      <dl className="grid grid-cols-1 gap-x-10 gap-y-4 border-y border-line-default py-4 sm:grid-cols-[auto_auto_auto] sm:justify-start">
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt className="type-label text-text-muted">{term}</dt>
            <dd className="type-body mt-1 text-text-primary">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex flex-wrap gap-4">
        <Cta href={paperPdf(paper.slug)}>Open the PDF</Cta>
        {/* The Book of Swarm also reads online, chapter by chapter (/book-of-swarm/). */}
        {paper.slug === "book-of-swarm" && (
          <Cta href="/book-of-swarm/" variant="secondary">
            Read online
          </Cta>
        )}
      </div>
    </div>
  );
}

/*
 * A paper's page, from the lo-fi frame "paper – detail" (7155:6164), drawn like a blog post:
 * the dot-field masthead with the way back, topic, title, the paper's own subtitle, its facts
 * and "Open the PDF"; on
 * paper, the editor's note (where there is one), the abstract and what's inside. The frame's
 * cover graphic is still to be designed and is left out.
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
              <Link href="/papers/" className="inline-block hover:text-text-primary">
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
            <Facts paper={paper} size={size} />
          </header>
        </Masthead>

        <div className="overflow-x-clip bg-paper-bg">
          <Container className="py-20">
            <div className="flex max-w-[720px] min-w-0 flex-col gap-14">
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
          </Container>
        </div>
      </article>
    </>
  );
}
