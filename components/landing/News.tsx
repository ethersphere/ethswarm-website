import { useState } from "react";
import { longDate } from "@/components/blog/meta";
import Link, { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { CategoryTabs } from "@/components/sections/CategoryTabs";

export type NewsPost = { title: string; date: string; banner: string | null; category: string | null; path: string };
/** One tab: its name and its newest posts (the first leads, the next three follow). */
export type NewsTab = { name: string; posts: NewsPost[] };

/*
 * A post's banner, whole: at the banners' own shape (1462 × 860, the social assets), so no
 * title, date or logo is cut off; on the surface colour with a hairline, so a dark banner
 * keeps its edge on the black page (Gasper, 22 Oct: trial, to show Andrea). At 390 no hairline
 * anywhere (8034:5601, Andrea #75).
 */
function Picture({ post, className }: { post: NewsPost; className: string }) {
  const frame = `${className} aspect-[1462/860] border border-line-default bg-bg-surface max-md:border-0`;
  return post.banner ? <img src={sitePath(post.banner)} alt="" loading="lazy" className={`${frame} object-cover`} /> : <div aria-hidden="true" className={frame} />;
}

/* A card opens its post on the site, or a workshop's recording in a new tab. */
function CardLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  if (/^https?:\/\//.test(href))
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/*
 * "Swarm news" (Landing frame 7669:10385, the section before the footer): the newest
 * posts from our blog, and the workshops. The frame's tabs (Network, Events, Ecosystem, Media,
 * All) are placeholders; ours are chosen in pages/index.tsx (newsTabs), All selected as in the
 * frame. Without JavaScript the All tab shows. The frame's "Author" is left out: posts
 * have no author (docs/missing-content.md). The lead's headline sits under its picture, not
 * on it: blog banners carry their own title (Andrea, #29).
 *
 * At 390 (8034:5601) the filter is a sideways slider and two posts follow the lead, side by
 * side (Andrea, #48: four cards become three). The lead's category, headline and date sit on its
 * artwork, 24 in and 116 down, over a shade rising to page black; the two tiles' pictures fade out
 * at their foot, the copy 16 under them (Andrea, #75). At 768 too, two across, as Ecosystem Highlights
 * above it (Andrea, #63): three wait for 1024.
 */
export function News({ tabs }: { tabs: NewsTab[] }) {
  const [current, setCurrent] = useState(0);
  const [lead, ...rest] = tabs[current].posts;
  return (
    <section className="relative py-20" aria-labelledby="swarm-news">
      {/* The frame's vertical stroke on the column's right edge, from the tab band down into the footer. */}
      <div aria-hidden="true" className="vertical-rule pointer-events-none absolute top-[195.5px] left-[min(calc(50%+564px),calc(100%-16px))] xl:left-[calc(50%+580px)] -bottom-[1.5px] z-10 hidden lg:block" />
      <Container>
        <h2 id="swarm-news" className="type-h2 py-2.5 text-text-primary">
          Swarm news
        </h2>
        <CategoryTabs narrow="slider" className="mt-12 max-lg:mt-6" label="News by category" tabs={tabs.map((t) => t.name)} current={current} onSelect={setCurrent} panel="swarm-news-posts" />
        <div id="swarm-news-posts" role="tabpanel" aria-live="polite" className="mt-12 max-lg:mt-6">
          {lead && (
            <CardLink href={lead.path} className="relative flex flex-col gap-6 outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary">
              <Picture post={lead} className="w-full max-md:aspect-[342/280]" />
              <span aria-hidden="true" className="news-lead-fade absolute inset-x-0 top-0 aspect-[342/280] md:hidden" />
              <span className="flex max-w-[860px] flex-col gap-3 max-md:absolute max-md:top-[116px] max-md:right-[39px] max-md:left-6">
                {lead.category && <span className="type-label text-green-name">{lead.category}</span>}
                <span className="type-h1 text-text-primary">{lead.title}</span>
                <time dateTime={lead.date} className="type-caption text-text-muted">
                  {longDate(lead.date)}
                </time>
              </span>
            </CardLink>
          )}
          {rest.length > 0 && (
            <ul className="mt-12 grid grid-cols-2 gap-5 max-lg:mt-6 max-md:gap-3 lg:grid-cols-3">
              {rest.map((post, i) => (
                <li key={`${post.path}${post.title}`} className={i === 2 ? "max-lg:hidden" : undefined}>
                  <CardLink href={post.path} className="relative flex flex-col gap-4 outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary">
                    <Picture post={post} className="w-full max-md:aspect-[165/91]" />
                    <span aria-hidden="true" className="news-tile-fade absolute inset-x-0 top-0 aspect-[165/91] md:hidden" />
                    <span className="flex flex-col gap-2">
                      {post.category && <span className="type-label text-green-name">{post.category}</span>}
                      <span className="type-h3 text-text-primary">{post.title}</span>
                      <time dateTime={post.date} className="type-caption text-text-muted">
                        {longDate(post.date)}
                      </time>
                    </span>
                  </CardLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </section>
  );
}
