import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import { BlogHeader } from "@/components/blog/BlogHeader";
import { Pagination } from "@/components/blog/Pagination";
import { PostCard } from "@/components/blog/PostCard";
import { PostMeta } from "@/components/blog/meta";
import { Container } from "@/components/layout/Container";
import { getPost, listPosts } from "@/lib/blog/load";
import { gridPage, gridPageCount, latestPage, latestPageCount } from "@/lib/blog/pages";
import { CATEGORIES, type Post, type PostSummary } from "@/lib/blog/types";

/*
 * Every blog URL except /blog/ itself:
 *   /blog/<year>/<slug>/          a post (no wireframe yet: simple article in site styles)
 *   /blog/page/<n>/               older Latest posts
 *   /blog/<category>/[page/<n>/]  a category tab
 */
type ListProps = { kind: "list"; title: string; active: string | null; base: string; page: number; pages: number; posts: PostSummary[] };
type PostProps = { kind: "post"; post: Post };
type Props = ListProps | PostProps;

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = listPosts();
  const paths: string[][] = posts.map((p) => p.path.split("/").filter(Boolean).slice(1));
  for (let n = 2; n <= latestPageCount(posts.length); n++) paths.push(["page", String(n)]);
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
    return {
      props: { kind: "list", title: "Swarm news", active: null, base: "/blog/", page, pages: latestPageCount(posts.length), posts: latestPage(posts, page) },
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

function PostPage({ post }: { post: Post }) {
  return (
    <>
      <Head>
        <title>{`${post.title} · Swarm`}</title>
        {post.description && <meta name="description" content={post.description} />}
        {post.banner && <meta property="og:image" content={post.banner} />}
      </Head>
      <Container className="py-16">
        <article>
          <PostMeta post={post} />
          <h1 className="type-h1 mt-4 max-w-3xl text-text-primary">{post.title}</h1>
          {post.banner && <img src={post.banner} alt="" className="mt-10 w-full max-w-4xl rounded-md" />}
          <div className="post-body mt-10 max-w-[42.5rem]" dangerouslySetInnerHTML={{ __html: post.html }} />
        </article>
      </Container>
    </>
  );
}
