import type { GetStaticProps } from "next";
import Head from "next/head";
import Link from "@/components/Link";
import { DotBand } from "@/components/blog/DotBand";
import { Filters } from "@/components/blog/Filters";
import { Masthead } from "@/components/blog/Masthead";
import { rowDate } from "@/components/blog/meta";
import { Pagination } from "@/components/blog/Pagination";
import { PostRows, SectionHead } from "@/components/blog/PostRows";
import { IndexStrands } from "@/components/blog/Strands";
import { Container } from "@/components/layout/Container";
import { homeSelection, listPosts } from "@/lib/blog/load";
import { INDEX_STRAND, firstRows, pageCount, rest, strands, type Strand } from "@/lib/blog/pages";
import type { PostSummary } from "@/lib/blog/types";

type Props = { featured: PostSummary; recent: PostSummary[]; series: Strand[]; pages: number };

export const getStaticProps: GetStaticProps<Props> = async () => {
  const posts = listPosts();
  const { featured } = homeSelection();
  const recent = firstRows(posts, featured, { series: true });
  return { props: { featured, recent, series: strands(posts, INDEX_STRAND), pages: pageCount(rest(posts, [featured, ...recent]).length) } };
};

/** Where a series' "All …" link leads: the category view that lists it in full. */
const seriesHome = (key: Strand["key"]) => (key === "call" ? "/blog/events/" : "/blog/development-updates/");

/* The blog's front page (Figma 7595:698): a dark masthead over the paper surface. */
export default function BlogIndex({ featured, recent, series, pages }: Props) {
  return (
    <>
      <Head>
        <title>Blog · Swarm</title>
        <meta name="description" content="Release notes, development updates, community calls and reports from the network — written for the people running it." />
      </Head>
      <Masthead art="index">
        <div className="max-w-[350px]">
          <p className="type-label text-green-name">Swarm news</p>
          <h1 className="type-h1 mt-2 text-text-primary">Blog</h1>
          <p className="type-body mt-8 text-text-secondary">
            Release notes, development updates, community calls and reports from the network — written for the people running it.
          </p>
        </div>
      </Masthead>

      <div className="overflow-x-clip bg-paper-bg">
        <Container className="pt-14 pb-20">
          <Filters active={null} />

          {/* "Card / Information — featured post" (7595:746). */}
          <article className="trim-marks group mt-12 border border-paper-line-strong bg-paper-surface p-6 sm:p-10">
            <p className="type-label-value flex flex-wrap gap-x-4 gap-y-1 text-paper-text-muted">
              <time dateTime={featured.date}>{rowDate(featured.date)}</time>
              <span className="uppercase">{featured.categories.join(" · ")}</span>
            </p>
            <h2 className="type-h2 mt-5 max-w-[47.5rem] text-paper-text-primary">
              <Link href={featured.path} className="after:absolute after:inset-0 group-hover:underline">
                {featured.title}
              </Link>
            </h2>
            <p className="type-body mt-5 text-paper-text-secondary">{featured.excerpt}</p>
            <p aria-hidden="true" className="type-action mt-5 text-paper-accent">
              Read the post →
            </p>
          </article>

          <div className="mt-20">
            <SectionHead id="recent">Recent</SectionHead>
            <div className="mt-4">
              <PostRows posts={recent} />
            </div>
            <div className="mt-10">
              <Pagination base="/blog/" page={1} pages={pages} />
            </div>
          </div>
        </Container>
      </div>

      <DotBand art="index" />

      <div className="overflow-x-clip bg-paper-bg">
        <Container className="py-20">
          <IndexStrands strands={series} more={seriesHome} />
        </Container>
      </div>
    </>
  );
}
