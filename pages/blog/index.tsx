import type { GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { BlogHeader } from "@/components/blog/BlogHeader";
import { Pagination } from "@/components/blog/Pagination";
import { Banner, PostCard } from "@/components/blog/PostCard";
import { PostMeta, postDate } from "@/components/blog/meta";
import { Container } from "@/components/layout/Container";
import { Frame } from "@/components/layout/Frame";
import { listPosts } from "@/lib/blog/load";
import { LATEST_FIRST_PAGE, latestPageCount } from "@/lib/blog/pages";
import type { PostSummary } from "@/lib/blog/types";

type Props = {
  featured: PostSummary;
  row: PostSummary[];
  pair: PostSummary[];
  devUpdates: PostSummary[];
  more: PostSummary[];
  pages: number;
};

export const getStaticProps: GetStaticProps<Props> = async () => {
  const posts = listPosts();
  return {
    props: {
      featured: posts[0],
      row: posts.slice(1, 5),
      pair: posts.slice(5, 7),
      devUpdates: posts.filter((p) => p.categories.includes("Development updates")).slice(0, 4),
      more: posts.slice(7, LATEST_FIRST_PAGE),
      pages: latestPageCount(posts.length),
    },
  };
};

/* The blog's first page, laid out as the "Swarm News" wireframe. */
export default function BlogIndex({ featured, row, pair, devUpdates, more, pages }: Props) {
  return (
    <>
      <Head>
        <title>Swarm news · Swarm</title>
        <meta name="description" content="News and updates from the Swarm ecosystem, published by the Swarm Foundation." />
      </Head>
      <BlogHeader active={null} />

      {/* Featured post: the banner at its own 16:9 proportions (never cropped), up to the
          1440px frame width, with the card directly under it. The wireframe overlays the
          card on the banner, but the real banners carry their own title there (decided
          24 Sep: card below). */}
      <section>
        <div className="bg-text-primary">
          <Frame>
            <Banner src={featured.banner} />
          </Frame>
        </div>
        <Container>
          <article className="group relative max-w-lg bg-surface p-6">
            <h2 className="type-h2 font-semibold text-text-primary group-hover:underline">
              <Link href={featured.path} className="after:absolute after:inset-0">
                {featured.title}
              </Link>
            </h2>
            <p className="type-body mt-3 line-clamp-3 text-text-secondary">{featured.excerpt}</p>
            <PostMeta post={featured} className="mt-4" />
          </article>
        </Container>
      </section>

      <Container className="py-16">
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {row.map((p) => (
            <PostCard key={p.path} post={p} />
          ))}
        </div>
        <div className="mt-16 grid gap-x-6 gap-y-12 lg:grid-cols-2">
          {pair.map((p) => (
            <PostCard key={p.path} post={p} size="large" />
          ))}
        </div>
      </Container>

      {/* "Swarm Development updates" band. */}
      <section className="bg-placeholder-filter">
        <Container className="py-16">
          <h2 className="type-h2 font-semibold text-text-primary">
            Swarm{" "}
            <Link href="/blog/development-updates/" className="underline underline-offset-4">
              Development updates
            </Link>
          </h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {devUpdates.map((p) => (
              <article key={p.path} className="group relative">
                <h3 className="type-h3 font-semibold text-text-primary group-hover:underline">
                  <Link href={p.path} className="after:absolute after:inset-0">
                    {p.title}
                  </Link>
                </h3>
                <p className="type-body-small mt-2 line-clamp-3 text-text-secondary">{p.excerpt}</p>
                <time dateTime={p.date} className="type-caption mt-3 block text-text-muted">
                  {postDate(p.date)}
                </time>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {more.map((p) => (
            <PostCard key={p.path} post={p} />
          ))}
        </div>
        <Pagination base="/blog/" page={1} pages={pages} />
      </Container>
    </>
  );
}
