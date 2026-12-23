import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import { DotBand } from "@/components/blog/DotBand";
import { Filters } from "@/components/blog/Filters";
import { Masthead } from "@/components/blog/Masthead";
import { longDate, rowDate } from "@/components/blog/meta";
import { Pagination } from "@/components/blog/Pagination";
import { PostRows, SectionHead } from "@/components/blog/PostRows";
import { Rail } from "@/components/blog/Rail";
import { CategoryStrands } from "@/components/blog/Strands";
import Link, { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { getPost, homeSelection, listPosts } from "@/lib/blog/load";
import { CATEGORY_STRAND, firstRows, nameFirst, pageCount, pageOf, rest, strands, type Strand } from "@/lib/blog/pages";
import { CATEGORIES, SERIES, categorySlug, type Post, type PostSummary } from "@/lib/blog/types";
import { cn } from "@/utils/cn";
import { OG_HEIGHT, OG_WIDTH, SITE_URL, ogImagePath } from "@/lib/og";

/*
 * Every blog URL except /blog/ itself:
 *   /blog/<year>/<slug>/          a post (Figma 7595:925)
 *   /blog/<category>/             a category (Figma 7595:1129)
 *   /blog/page/<n>/, /blog/<category>/page/<n>/   the rest of a list, as plain rows
 */
type Scope = { title: string; active: string | null; base: string };
type CategoryProps = Scope & { kind: "category"; latest: PostSummary | null; rows: PostSummary[]; series: Strand[]; pages: number };
type ListProps = Scope & { kind: "list"; page: number; pages: number; posts: PostSummary[] };
type PostProps = { kind: "post"; post: Post };
type Props = CategoryProps | ListProps | PostProps;

/** What the first page of a list shows as rows, so the numbered pages can leave it out. */
function firstPage(posts: PostSummary[], category: (typeof CATEGORIES)[number] | undefined) {
  if (!category) {
    const { featured } = homeSelection();
    return [featured, ...firstRows(posts, featured, { series: true })];
  }
  return firstRows(posts.filter((p) => p.categories.includes(category.name)));
}

function scopeOf(posts: PostSummary[], category: (typeof CATEGORIES)[number] | undefined) {
  const inScope = category ? posts.filter((p) => p.categories.includes(category.name)) : posts;
  return { inScope, older: rest(inScope, firstPage(posts, category)) };
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = listPosts();
  const paths: string[][] = posts.map((p) => p.path.split("/").filter(Boolean).slice(1));
  for (const category of [undefined, ...CATEGORIES]) {
    const prefix = category ? [category.slug] : [];
    if (category) paths.push(prefix);
    for (let n = 2; n <= pageCount(scopeOf(posts, category).older.length); n++) paths.push([...prefix, "page", String(n)]);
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

  const category = path[0] === "page" ? undefined : CATEGORIES.find((c) => c.slug === path[0]);
  if (path[0] !== "page" && !category) return { notFound: true };
  const scope: Scope = category ? { title: category.name, active: category.slug, base: `/blog/${category.slug}/` } : { title: "Blog", active: null, base: "/blog/" };
  const { inScope, older } = scopeOf(posts, category);
  const pages = pageCount(older.length);
  const pageAt = category ? path[1] === "page" && path[2] : path[1];

  if (pageAt) {
    const page = Number(pageAt);
    return { props: { ...scope, kind: "list", page, pages, posts: pageOf(older, page) } };
  }
  return { props: { ...scope, kind: "category", latest: inScope[0] ?? null, rows: firstRows(inScope), series: nameFirst(strands(inScope, CATEGORY_STRAND), category?.name), pages } };
};

export default function BlogPath(props: Props) {
  if (props.kind === "post") return <PostPage post={props.post} />;
  return props.kind === "category" ? <CategoryPage {...props} /> : <ListPage {...props} />;
}

/** The category masthead's copy. Only Development updates has a line in the frame. */
const ABOUT: Record<string, string> = {
  "development-updates": "Releases, the monthly development report and the state of the network — newest first.",
};

function ListMasthead({ title, active }: Scope) {
  return (
    <Masthead art={active ? "category" : "index"}>
      <div className="max-w-[350px]">
        <p className="type-label text-green-name">Swarm news</p>
        <h1 className="type-h1 mt-2 text-text-primary">{title}</h1>
        {active && ABOUT[active] && <p className="type-body mt-8 text-text-secondary">{ABOUT[active]}</p>}
      </div>
    </Masthead>
  );
}

/*
 * A category (Figma 7595:1129). It opens with the newest item, "Latest", so a link to
 * the category always lands on what is new; then its newest posts outside the series,
 * a dot band, and the series it holds.
 */
function CategoryPage({ latest, rows, series, pages, ...scope }: CategoryProps) {
  return (
    <>
      <Head>
        <title>{`${scope.title} · Blog · Swarm`}</title>
      </Head>
      <ListMasthead {...scope} />
      <div className="overflow-x-clip bg-paper-bg">
        <Container className="pt-14 pb-20">
          <Filters active={scope.active} />
          {latest && (
            // The newest post's short description under its title, as in the rows below (Gasper, 5 Nov).
            <div className="group relative mt-12 flex flex-col gap-x-5 gap-y-1 py-5 sm:flex-row sm:items-baseline">
              <span className="type-label text-paper-text-muted">Latest</span>
              <div className="min-w-0 flex-1">
                <Link href={latest.path} className="type-h3 text-paper-text-primary after:absolute after:inset-0 group-hover:underline">
                  {latest.title}
                </Link>
                <p className="type-body-small mt-2.5 max-w-[45rem] text-paper-text-secondary">{latest.excerpt}</p>
              </div>
              <time dateTime={latest.date} className="type-label-value text-paper-text-muted">
                {rowDate(latest.date)}
              </time>
            </div>
          )}
          {rows.length > 0 && (
            <div className="mt-12">
              <SectionHead id="recent">{scope.active === "development-updates" ? "Releases" : "Recent"}</SectionHead>
              <div className="mt-12">
                <PostRows posts={rows} roomy />
              </div>
            </div>
          )}
          {series.length === 0 && (
            <div className="mt-10">
              <Pagination base={scope.base} page={1} pages={pages} />
            </div>
          )}
        </Container>
      </div>
      {series.length > 0 && (
        <>
          <DotBand art="category" />
          <div className="overflow-x-clip bg-paper-bg">
            <Container className="py-20">
              <CategoryStrands strands={series} earlier={pages > 1 ? `${scope.base}page/2/` : null} />
            </Container>
          </div>
        </>
      )}
    </>
  );
}

/* Pages 2 and on of a list: every remaining post as a row. Not in the frames (see lib/blog/pages.ts). */
function ListPage({ page, pages, posts, ...scope }: ListProps) {
  return (
    <>
      <Head>
        <title>{`${scope.title} · page ${page} · Blog · Swarm`}</title>
      </Head>
      <ListMasthead {...scope} />
      <div className="overflow-x-clip bg-paper-bg">
        <Container className="pt-14 pb-20">
          <Filters active={scope.active} />
          <div className="mt-12">
            <SectionHead id="posts">{`Page ${page}`}</SectionHead>
            <div className="mt-4">
              <PostRows posts={posts} />
            </div>
          </div>
          <div className="mt-10">
            <Pagination base={scope.base} page={page} pages={pages} />
          </div>
        </Container>
      </div>
    </>
  );
}

/** "Block / Destination" on paper (7595:1040): where to read on. */
function Destination({ href, label, title, text }: { href: string; label: string; title: string; text?: string }) {
  return (
    <Link href={href} className="group relative flex min-h-[145px] flex-col gap-3 border border-paper-line-strong py-7 pr-16 pl-8 transition-colors hover:bg-paper-surface">
      <span className="type-label text-paper-text-muted group-hover:text-paper-text-primary">{label}</span>
      <span className="type-action text-paper-text-primary">{title}</span>
      {text && <span className="type-body-small line-clamp-1 text-paper-text-muted">{text}</span>}
      <span aria-hidden="true" className="type-body-small absolute right-8 bottom-7 text-paper-text-muted">
        ›
      </span>
    </Link>
  );
}

const kindOf = (post: PostSummary) => SERIES.find((s) => s.key === post.series?.key)?.kind;
/** Posts from a repeating template (the series, Bee releases) share one cover each: it is not repeated on the post. A one-off post with a title card says so itself (`banner_on_post = false`). */
const templated = (post: PostSummary) => !post.bannerOnPost || post.series !== null || /^Bee (Version|v)\s*\d/i.test(post.title);

/*
 * A post (Figma 7595:925): the dot-field masthead with date, category, title and
 * standfirst; the read on paper, 720 wide, beside a rail; a dot band at one section
 * boundary of a longer post; then "Read more".
 */
function PostPage({ post }: { post: Post }) {
  const category = post.categories[0];
  // "On this page" lists the ## sections; a post built on ### (the monthly updates) lists those too, so
  // each of its sections is there (Gasper, 5 Nov: October's showed only its one ## heading).
  const top = post.toc.filter((entry) => entry.level === 2);
  const sections = top.length >= 2 ? top : post.toc;
  const several = post.html.length > 1;
  const body = (html: string, part: number) => (
    <div id={`post-part-${part}`} className="overflow-x-clip bg-paper-bg">
      <Container className="flex flex-col gap-12 py-20 lg:flex-row lg:items-start lg:gap-[120px]">
        <div className="min-w-0 lg:w-[720px] lg:shrink-0">
          {part === 0 && post.banner && !templated(post) && <img src={sitePath(post.banner)} alt="" className="mb-10 w-full" />}
          <div className="post-body" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
        {/* Beside every part, not only the first (Gasper, 22 Oct: trial for Andrea; the frame draws it
            beside the first part only): after the dot band a long post keeps its contents in reach.
            Only the panel of the part being read shows, so the two never appear together. */}
        <aside data-pagefind-ignore="all" className="lg:sticky lg:top-24 lg:w-[320px] lg:shrink-0">
          <Rail path={post.path} sections={sections} part={several ? `post-part-${part}` : undefined} />
        </aside>
      </Container>
    </div>
  );
  return (
    <>
      <Head>
        <title>{`${post.title} · Swarm`}</title>
        {post.description && <meta name="description" content={post.description} />}
        {/* Link previews: the post's own banner as a full address on the live site (lib/og.ts). */}
        <meta key="og:type" property="og:type" content="article" />
        <meta key="og:site_name" property="og:site_name" content="Swarm" />
        <meta property="og:title" content={post.title} />
        {post.description && <meta property="og:description" content={post.description} />}
        <meta property="og:url" content={`${SITE_URL}${post.path}`} />
        {post.banner && <meta key="og:image" property="og:image" content={`${SITE_URL}${ogImagePath(post.banner)}`} />}
        {post.banner && <meta key="og:image:width" property="og:image:width" content={String(OG_WIDTH)} />}
        {post.banner && <meta key="og:image:height" property="og:image:height" content={String(OG_HEIGHT)} />}
        <meta key="twitter:card" name="twitter:card" content={post.banner ? "summary_large_image" : "summary"} />
        <meta key="twitter:site" name="twitter:site" content="@ethswarm" />
      </Head>
      {/* The post's date for site search's results (the date line itself is left out of the index). */}
      <article data-pagefind-meta={`date:${post.date.slice(0, 10)}`}>
        <Masthead art="post">
          <header className="max-w-[840px]">
            {/* Site search reads the post's text, not this line (scripts/search-index.mjs). */}
            <p data-pagefind-ignore className="type-label-value flex flex-wrap items-center gap-x-4 gap-y-1 text-text-secondary">
              <time dateTime={post.date}>{longDate(post.date)}</time>
              {post.categories.map((name) => (
                <span key={name} className="flex items-center gap-4">
                  <span aria-hidden="true" className="size-[3px] rounded-full bg-text-muted" />
                  <Link href={`/blog/${categorySlug(name)}/`} className="inline-block uppercase hover:text-text-primary">
                    {name}
                  </Link>
                </span>
              ))}
            </p>
            <h1 className="type-h1 mt-2 text-text-primary">{post.title}</h1>
            {post.description && <p className="type-body mt-8 max-w-[29.5rem] text-text-secondary">{post.description}</p>}
            {post.watch && (
              <p className="type-body mt-4 max-w-[29.5rem] text-text-secondary">
                {post.watch.label}{" "}
                {post.watch.links.map((link, i) => (
                  <span key={link.href}>
                    {i > 0 && ", "}
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-text-primary underline underline-offset-2 hover:text-accent-default">
                      {link.label}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </header>
        </Masthead>
        {post.html.map((part, i) => (
          <div key={i}>
            {i > 0 && <DotBand art="post" />}
            {body(part, i)}
          </div>
        ))}
      </article>

      {/* Other posts' titles and openings: kept out of the search index, or every post matches the words of its neighbours. */}
      <section aria-labelledby="read-more" data-pagefind-ignore="all" className="overflow-x-clip bg-paper-bg">
        <Container className={cn("pb-20", post.html.length > 1 ? "pt-0" : "pt-20")}>
          <SectionHead id="read-more">Read more</SectionHead>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {post.related.map((related) => (
              <Destination
                key={related.path}
                href={related.path}
                label={[related.categories[0] ?? "Blog", kindOf(related)].filter(Boolean).join(" — ")}
                title={related.title}
                text={related.excerpt}
              />
            ))}
            {category && (
              <Destination
                href={`/blog/${categorySlug(category)}/`}
                label={`${category} — Index`}
                title={`All ${category.toLowerCase()}`}
                text={category === "Development updates" ? "Every release note and monthly update, newest first." : undefined}
              />
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
