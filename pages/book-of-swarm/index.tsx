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

/** "2.1 Topology and routing" → ["2.1", "Topology and routing"]. */
const split = (text: string) => text.match(/^(\d+(?:\.\d+)*)\s+(.*)$/)?.slice(1) ?? ["", text];

/*
 * One page in the contents: its number hanging in a narrow column (so unnumbered pages line up
 * with the rest), its title, and under a chapter its sections (2.1, 2.2…) in smaller, lighter type,
 * as the printed Contents and Pro Git list them. Part II's own opening page is its "Introduction".
 */
function Entry({ entry }: { entry: BookEntry }) {
  const number = entry.number.replace(/^Chapter /, "");
  const intro = entry.slug === "design-and-architecture";
  const sections = entry.toc.filter((t) => t.level === 2 && /^\d/.test(t.text));
  return (
    <div className="grid grid-cols-[2rem_1fr] gap-x-2">
      <span className="type-body text-paper-text-muted tabular-nums">{intro ? "" : number}</span>
      <div>
        <Link href={bookPath(entry.slug)} className="type-body text-paper-text-primary hover:underline">
          {intro ? "Introduction" : entry.title}
        </Link>
        {sections.length > 0 && (
          <ol className="mt-1.5 flex flex-col gap-0.5">
            {sections.map((section) => {
              const [n, text] = split(section.text);
              return (
                <li key={section.id} className="type-body-small grid grid-cols-[2.5rem_1fr] gap-x-2">
                  <span className="text-paper-text-muted tabular-nums">{n}</span>
                  <Link href={`${bookPath(entry.slug)}#${section.id}`} className="text-paper-text-secondary hover:text-paper-text-primary hover:underline">
                    {text}
                  </Link>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}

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
              <div className="mt-6 flex flex-col gap-8">
                {GROUPS.map(({ group, title }) => {
                  const entries = contents.filter((e) => e.group === group);
                  if (entries.length === 0) return null;
                  return (
                    <div key={group}>
                      {title && <h3 className="type-label mb-2 text-paper-text-muted">{title}</h3>}
                      <ol className="divide-y divide-paper-line-default border-y border-paper-line-default">
                        {entries.map((entry) => (
                          <li key={entry.slug} className="py-3">
                            <Entry entry={entry} />
                          </li>
                        ))}
                      </ol>
                    </div>
                  );
                })}
              </div>
              <p className="type-body-small mt-10 text-paper-text-muted">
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
