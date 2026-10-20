import type { GetStaticProps } from "next";
import Head from "next/head";
import { Book } from "@/components/landing/Book";
import { Ecosystem } from "@/components/landing/Ecosystem";
import { Hero } from "@/components/landing/Hero";
import { News, type NewsPost, type NewsTab } from "@/components/landing/News";
import { Principles } from "@/components/landing/Principles";
import { WhyCarousel } from "@/components/landing/WhyCarousel";
import { Possibility } from "@/components/sections/Possibility";
import { possibility } from "@/data/landing";
import { possibilityStories } from "@/data/possibility";
import { listPosts } from "@/lib/blog/load";
import { CATEGORIES, type PostSummary } from "@/lib/blog/types";
import { loadSla, type Sla } from "@/lib/sla/load";

/*
 * Landing, from the Figma frame "landing — dark pass" (7669:10385, #16). Sections meet on
 * the frame's rules: a tapering horizon (.horizon-rule) or a plain closing line. "Swarm
 * news" shows the newest posts from our blog.
 */
export default function Home({ sla, news }: { sla: Sla; news: NewsTab[] }) {
  return (
    <>
      <Head>
        <title>Swarm · Decentralized server</title>
        <meta name="description" content="Swarm is a decentralized storage and communication network: everything a server does, without a single off switch." />
      </Head>
      <Hero sla={sla} />
      <div aria-hidden="true" className="horizon-rule" />
      <WhyCarousel />
      <div className="border-t border-line-read">
        <Possibility label={possibility.label} title={possibility.title} text={possibility.text} stories={possibilityStories} />
      </div>
      <div aria-hidden="true" className="horizon-rule" />
      <Principles />
      <div className="border-t border-line-read">
        <Book />
      </div>
      <div className="border-t border-line-read">
        <Ecosystem />
      </div>
      <div className="border-t border-line-read">
        <News tabs={news} />
      </div>
    </>
  );
}

/** Per tab, the four newest posts (a lead and three), read from content/blog at build time. */
function newsTabs(): NewsTab[] {
  const posts = listPosts();
  const pick = (list: PostSummary[]): NewsPost[] =>
    list.slice(0, 4).map((p) => ({ title: p.title, date: p.date, banner: p.banner, category: p.categories[0] ?? null, path: p.path }));
  const tabs = CATEGORIES.map((c) => ({ name: c.name, posts: pick(posts.filter((p) => p.categories.includes(c.name))) })).filter((t) => t.posts.length > 0);
  return [...tabs, { name: "All", posts: pick(posts) }];
}

export const getStaticProps: GetStaticProps<{ sla: Sla; news: NewsTab[] }> = async () => ({ props: { sla: await loadSla(), news: newsTabs() } });
