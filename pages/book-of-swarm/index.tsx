import type { GetStaticProps } from "next";
import Head from "next/head";
import { Masthead } from "@/components/blog/Masthead";
import { SectionHead } from "@/components/blog/PostRows";
import { Cta } from "@/components/Cta";
import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { paperPdf, papers } from "@/data/papers";
import { bookContents, type BookEntry, type BookGroup } from "@/lib/book/load";
import { bookPath } from "@/lib/book/paths";

type Props = { contents: BookEntry[] };

export const getStaticProps: GetStaticProps<Props> = async () => ({ props: { contents: bookContents() } });

const book = papers.find((p) => p.slug === "book-of-swarm")!;

/* The book's own grouping: front matter, its three parts, back matter. */
const GROUPS: { group: BookGroup; title: string | null }[] = [
  { group: "front", title: null },
  { group: "I", title: "Part I · Prelude" },
  { group: "II", title: "Part II · Design and architecture" },
  { group: "III", title: "Part III · Indexes" },
  { group: "back", title: null },
];

/*
 * The Book of Swarm read online: its title page (the book's own subtitle, author, edition and
 * licence, from the Paper Library entry and the book's title page) and its contents, on paper,
 * drawn like the Paper Library's paper page. Each chapter opens at /book-of-swarm/<chapter>/.
 * No frame of its own yet: a trial for Andrea (docs/missing-content.md).
 */
export default function BookIndex({ contents }: Props) {
  return (
    <>
      <Head>
        <title>The Book of Swarm · Swarm</title>
        <meta name="description" content={book.line} />
      </Head>
      <article>
        <Masthead art="post">
          <header className="max-w-[840px]">
            <p className="type-label-value flex flex-wrap items-center gap-x-4 gap-y-1 text-text-secondary">
              <Link href={`/papers/${book.slug}/`} className="inline-block hover:text-text-primary">
                <span aria-hidden="true">← </span>Paper Library
              </Link>
            </p>
            <h1 className="type-h1 mt-2 text-text-primary">{book.title}</h1>
            <p className="type-body mt-8 max-w-[36rem] text-text-secondary">
              {book.subtitle} {book.authors}, {book.version}.
            </p>
            <Cta href={paperPdf(book.slug)} variant="secondary" className="mt-8">
              Open the PDF
            </Cta>
          </header>
        </Masthead>
        <div className="overflow-x-clip bg-paper-bg">
          <Container className="py-20">
            <section aria-labelledby="contents" className="max-w-[720px]">
              <SectionHead id="contents">Contents</SectionHead>
              <div className="mt-6 flex flex-col gap-10">
                {GROUPS.map(({ group, title }) => {
                  const entries = contents.filter((e) => e.group === group);
                  if (entries.length === 0) return null;
                  return (
                    <div key={group}>
                      {title && <h3 className="type-label mb-3 text-paper-text-muted">{title}</h3>}
                      <ol className="divide-y divide-paper-line-default border-y border-paper-line-default">
                        {entries.map((entry) => (
                          <li key={entry.slug}>
                            <Link href={bookPath(entry.slug)} className="type-body flex gap-6 py-3.5 text-paper-text-primary hover:underline">
                              <span className="w-16 shrink-0 text-paper-text-muted tabular-nums">{entry.number.replace(/^Chapter /, "")}</span>
                              {entry.title}
                            </Link>
                          </li>
                        ))}
                      </ol>
                    </div>
                  );
                })}
              </div>
              <p className="type-body-small mt-12 text-paper-text-muted">
                This work is licensed under a Creative Commons “Attribution-NonCommercial-ShareAlike 3.0 Unported” license.{" "}
                <a href="https://creativecommons.org/licenses/by-nc-sa/3.0/deed.en" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-paper-text-primary">
                  CC BY-NC-SA 3.0
                </a>
                . ISBN 978-615-01-9983-2.
              </p>
            </section>
          </Container>
        </div>
      </article>
    </>
  );
}
