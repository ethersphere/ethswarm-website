import { useState } from "react";
import { longDate } from "@/components/blog/meta";
import Link, { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { CategoryTabs } from "@/components/sections/CategoryTabs";

export type NewsPost = { title: string; date: string; banner: string | null; category: string | null; path: string };
/** One tab: its name and its newest posts (the first leads, the next three follow). */
export type NewsTab = { name: string; posts: NewsPost[] };

function Picture({ post, className }: { post: NewsPost; className: string }) {
  return post.banner ? (
    <img src={sitePath(post.banner)} alt="" loading="lazy" className={`${className} object-cover`} />
  ) : (
    <div aria-hidden="true" className={`${className} bg-bg-surface`} />
  );
}

/*
 * "Swarm news" (Landing frame 7669:10385, the section before the footer): the newest
 * posts from our blog. The frame's tabs (Network, Events, Ecosystem, Media, All) are
 * placeholders for categories; these are the blog's own, All first selected as in the
 * frame. Without JavaScript the All tab shows. The frame's "Author" is left out: posts
 * have no author (docs/missing-content.md).
 */
export function News({ tabs }: { tabs: NewsTab[] }) {
  const [current, setCurrent] = useState(tabs.length - 1);
  const [lead, ...rest] = tabs[current].posts;
  return (
    <section className="relative py-20" aria-labelledby="swarm-news">
      {/* The frame's vertical stroke on the column's right edge, from the tab band down into the footer. */}
      <div aria-hidden="true" className="vertical-rule pointer-events-none absolute top-[195.5px] left-[min(calc(50%+564px),calc(100%-16px))] xl:left-[calc(50%+580px)] z-10 hidden h-[944px] lg:block" />
      <Container>
        <h2 id="swarm-news" className="type-h2 py-2.5 text-text-primary">
          Swarm news
        </h2>
        <CategoryTabs className="mt-12" label="News by category" tabs={tabs.map((t) => t.name)} current={current} onSelect={setCurrent} panel="swarm-news-posts" />
        <div id="swarm-news-posts" role="tabpanel" aria-live="polite" className="mt-12">
          {lead && (
            <Link href={lead.path} className="relative block h-[420px] outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary">
              <Picture post={lead} className="absolute inset-0 size-full" />
              {/* The frame's shade: the lower 320, clear to 96% page black. */}
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-80 bg-linear-to-b from-transparent via-bg-page/75 via-55% to-bg-page/96" />
              <span className="absolute bottom-10 left-10 flex max-w-[860px] flex-col gap-3 pr-10">
                {lead.category && <span className="type-label text-green-name">{lead.category}</span>}
                <span className="type-h1 text-text-primary">{lead.title}</span>
                <time dateTime={lead.date} className="type-caption text-text-muted">
                  {longDate(lead.date)}
                </time>
              </span>
            </Link>
          )}
          {rest.length > 0 && (
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {rest.map((post) => (
                <li key={post.path}>
                  <Link href={post.path} className="flex flex-col gap-4 outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary">
                    <Picture post={post} className="h-45 w-full" />
                    <span className="flex flex-col gap-2">
                      {post.category && <span className="type-label text-green-name">{post.category}</span>}
                      <span className="type-h3 text-text-primary">{post.title}</span>
                      <time dateTime={post.date} className="type-caption text-text-muted">
                        {longDate(post.date)}
                      </time>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </section>
  );
}
