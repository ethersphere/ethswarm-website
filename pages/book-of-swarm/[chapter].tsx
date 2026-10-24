import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import { BookContentsInline, BookRail } from "@/components/book/BookRail";
import { FigureViewer } from "@/components/book/FigureViewer";
import { Masthead } from "@/components/blog/Masthead";
import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { bookContents, bookPage, type BookEntry, type BookPage } from "@/lib/book/load";
import { bookPath } from "@/lib/book/paths";

type Props = { page: BookPage; prev: BookEntry | null; next: BookEntry | null; contents: BookEntry[] };

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: bookContents().map((p) => ({ params: { chapter: p.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props, { chapter: string }> = async ({ params }) => {
  const found = bookPage(params!.chapter);
  if (!found) return { notFound: true };
  return { props: { ...found, contents: bookContents() } };
};

const label = (entry: BookEntry) => (entry.number ? `${entry.number} · ${entry.title}` : entry.title);

/** "Block / Destination" on paper, as the blog's Read more: the previous or next page of the book. */
function Turn({ entry, dir }: { entry: BookEntry; dir: "Previous" | "Next" }) {
  return (
    <Link href={bookPath(entry.slug)} className="group relative flex min-h-[120px] flex-col gap-3 border border-paper-line-strong py-7 pr-16 pl-8 transition-colors hover:bg-paper-surface">
      <span className="type-label text-paper-text-muted group-hover:text-paper-text-primary">{dir}</span>
      <span className="type-action text-paper-text-primary">{label(entry)}</span>
      <span aria-hidden="true" className="type-body-small absolute right-8 bottom-7 text-paper-text-muted">
        {dir === "Next" ? "→" : "←"}
      </span>
    </Link>
  );
}

/*
 * A page of The Book of Swarm read online (scripts/import-book.mjs), drawn like a blog post
 * (Figma 7595:925): the dot-field masthead with the way back to the book, the chapter's number
 * and title; the text on paper, 720 wide, beside a rail with the page's sections and the book's
 * chapters; then the previous and next page. No frame of its own yet: a trial for Andrea
 * (docs/missing-content.md).
 */
export default function BookChapter({ page, prev, next, contents }: Props) {
  return (
    <>
      <Head>
        <title>{`${page.title} · The Book of Swarm`}</title>
        <meta name="description" content={`${page.number ? `${page.number}: ` : ""}${page.title}. From The Book of Swarm by Viktor Trón (2024), read online.`} />
      </Head>
      <article>
        <Masthead art="post">
          <header className="max-w-[840px]">
            <p data-pagefind-ignore className="type-label-value flex flex-wrap items-center gap-x-4 gap-y-1 text-text-secondary">
              <Link href="/book-of-swarm/" className="inline-block hover:text-text-primary">
                <span aria-hidden="true">← </span>The Book of Swarm
              </Link>
              {page.number && (
                <>
                  <span aria-hidden="true" className="size-[3px] rounded-full bg-text-muted" />
                  <span className="uppercase">{page.number}</span>
                </>
              )}
            </p>
            <h1 className="type-h1 mt-2 text-text-primary">{page.title}</h1>
          </header>
        </Masthead>
        <div className="overflow-x-clip bg-paper-bg">
          <Container className="flex flex-col gap-12 py-20 lg:flex-row lg:items-start lg:gap-[120px]">
            <div className="min-w-0 lg:w-[720px] lg:shrink-0">
              <BookContentsInline slug={page.slug} toc={page.toc} />
              <div id="book-text" className="post-body book-body" dangerouslySetInnerHTML={{ __html: page.html }} />
            </div>
            <FigureViewer within="#book-text" />
            <aside data-pagefind-ignore="all" className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:w-[320px] lg:shrink-0 lg:overflow-y-auto lg:[scrollbar-width:thin]">
              <BookRail slug={page.slug} toc={page.toc} contents={contents} />
            </aside>
          </Container>
        </div>
      </article>
      <nav aria-label="Previous and next" data-pagefind-ignore="all" className="overflow-x-clip bg-paper-bg">
        <Container className="grid gap-5 pb-20 md:grid-cols-2">
          {prev ? <Turn entry={prev} dir="Previous" /> : <span />}
          {next && <Turn entry={next} dir="Next" />}
        </Container>
      </nav>
    </>
  );
}
