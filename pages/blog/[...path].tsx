import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import { BlogHeader } from "@/components/blog/BlogHeader";
import { Pagination } from "@/components/blog/Pagination";
import { PostCard } from "@/components/blog/PostCard";
import Link, { sitePath } from "@/components/Link";
import { Pill } from "@/components/blog/meta";
import { ShareLinks } from "@/components/blog/ShareLinks";
import { Container } from "@/components/layout/Container";
import { getPost, homeSelection, listPosts } from "@/lib/blog/load";
import { gridPage, gridPageCount, latestFirstPage, latestPage, latestPageCount, latestRest } from "@/lib/blog/pages";
import { CATEGORIES, categorySlug, type Post, type PostSummary } from "@/lib/blog/types";

const longDateFormat = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const longDate = (iso: string) => longDateFormat.format(new Date(iso));

/*
 * Every blog URL except /blog/ itself:
 *   /blog/<year>/<slug>/          a post (no wireframe yet: simple article in site styles)
 *   /blog/page/<n>/               older Latest posts
 *   /blog/<category>/[page/<n>/]  a category tab
 */
type ListProps = { kind: "list"; title: string; active: string | null; base: string; page: number; pages: number; posts: PostSummary[] };
type PostProps = { kind: "post"; post: Post };
type Props = ListProps | PostProps;

function latestRestPosts(posts: PostSummary[]): PostSummary[] {
  const { featured, secondary } = homeSelection();
  return latestRest(posts, latestFirstPage(posts, featured, secondary));
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = listPosts();
  const rest = latestRestPosts(posts);
  const paths: string[][] = posts.map((p) => p.path.split("/").filter(Boolean).slice(1));
  for (let n = 2; n <= latestPageCount(rest.length); n++) paths.push(["page", String(n)]);
  for (const c of CATEGORIES) {
    const count = posts.filter((p) => p.categories.includes(c.name)).length;
    paths.push([c.slug]);
    for (let n = 2; n <= gridPageCount(count); n++) paths.push([c.slug, "page", String(n)]);
  }
  return { paths: paths.map((path) => ({ params: { path } })), fallback: false };
};

export const getStaticProps: GetStaticProps<Props, { path: string[] }> = async ({ params }) => {
  const path = params!.path;
  const posts = listPosts();

  if (path.length === 2 && /^\d{4}$/.test(path[0])) {
    const post = getPost(`/blog/${path[0]}/${path[1]}/`);
    return post ? { props: { kind: "post", post } } : { notFound: true };
  }
  if (path[0] === "page") {
    const page = Number(path[1]);
    const rest = latestRestPosts(posts);
    return {
      props: { kind: "list", title: "Swarm news", active: null, base: "/blog/", page, pages: latestPageCount(rest.length), posts: latestPage(rest, page) },
    };
  }
  const category = CATEGORIES.find((c) => c.slug === path[0]);
  if (!category) return { notFound: true };
  const inCategory = posts.filter((p) => p.categories.includes(category.name));
  const page = path[1] === "page" ? Number(path[2]) : 1;
  return {
    props: {
      kind: "list",
      title: category.name,
      active: category.slug,
      base: `/blog/${category.slug}/`,
      page,
      pages: gridPageCount(inCategory.length),
      posts: gridPage(inCategory, page),
    },
  };
};

export default function BlogPath(props: Props) {
  return props.kind === "post" ? <PostPage post={props.post} /> : <ListPage {...props} />;
}

function ListPage({ title, active, base, page, pages, posts }: ListProps) {
  return (
    <>
      <Head>
        <title>{`${title}${page > 1 ? ` · page ${page}` : ""} · Swarm`}</title>
      </Head>
      <BlogHeader active={active} />
      <Container className="py-16">
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((p) => (
            <PostCard key={p.path} post={p} />
          ))}
        </div>
        <Pagination base={base} page={page} pages={pages} />
      </Container>
    </>
  );
}

/*
 * Post page. No wireframe yet, so it follows the current blog's structure (24 Sep):
 * date | category + title, full-width banner, sticky sidebar (Jump to, Published in,
 * Share to) next to the body, then "Read more" with related posts.
 */
function PostPage({ post }: { post: Post }) {
  const label = "type-card-title font-semibold text-text-muted";
  return (
    <>
      <Head>
        <title>{`${post.title} · Swarm`}</title>
        {post.description && <meta name="description" content={post.description} />}
        {post.banner && <meta property="og:image" content={post.banner} />}
      </Head>
      <Container className="py-16">
        <article>
          <header className="grid gap-6 lg:grid-cols-12">
            <time dateTime={post.date} className="type-body-small text-text-muted lg:col-span-3">
              {longDate(post.date)}
            </time>
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2">
                <Pill tone="blog">Foundation</Pill>
                {post.categories.map((c) => (
                  <Link key={c} href={`/blog/${categorySlug(c)}/`}>
                    <Pill>{c}</Pill>
                  </Link>
                ))}
              </div>
              <h1 className="type-h1 mt-4 text-text-primary">{post.title}</h1>
            </div>
          </header>

          {post.banner && <img src={sitePath(post.banner)} alt="" className="mt-12 aspect-video w-full rounded-md object-cover" />}

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="space-y-10 lg:sticky lg:top-24">
                {post.toc.length > 0 && (
                  <nav aria-label="Jump to" className="hidden lg:block">
                    <p className={label}>Jump to</p>
                    <ul className="mt-3 space-y-2">
                      {post.toc.map((h) => (
                        <li key={h.id} className={h.level === 3 ? "pl-3" : undefined}>
                          <a href={sitePath(`${post.path}#${h.id}`)} className="type-body-small text-text-secondary underline underline-offset-2 hover:text-accent">
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
                {post.categories.length > 0 && (
                  <div>
                    <p className={label}>Published in</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {post.categories.map((c) => (
                        <Link key={c} href={`/blog/${categorySlug(c)}/`}>
                          <Pill>{c}</Pill>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <p className={label}>Share to</p>
                  <div className="mt-3">
                    <ShareLinks path={post.path} />
                  </div>
                </div>
              </div>
            </aside>
            <div className="post-body lg:col-span-7" dangerouslySetInnerHTML={{ __html: post.html }} />
          </div>
        </article>

        {post.related.length > 0 && (
          <section aria-labelledby="read-more" className="mt-24">
            <h2 id="read-more" className="type-h2 text-text-primary">
              Read more
            </h2>
            <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {post.related.map((p) => (
                <PostCard key={p.path} post={p} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}
