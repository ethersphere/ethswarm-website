import { existsSync } from "node:fs";
import { join } from "node:path";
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
import type { CategoryName, PostSummary } from "@/lib/blog/types";
import { allEvents } from "@/lib/events";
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

/*
 * Per tab, the four newest items (a lead and three), read at build time (Gasper, 24 Oct): the
 * blog's Development updates, Events and Ecosystem; Network, the State of the Network reports;
 * Workshops, from the Events page's list (content/events.json: no blog posts), each opening its
 * recording; All, the newest posts. Grants and Tutorials are left out (their
 * newest posts are from 2023–24); they stay on the blog.
 */
const workshopBanner = (date: string) => `/images/events/banners/workshop-${date}.webp`;

function newsTabs(): NewsTab[] {
  const posts = listPosts();
  const pick = (list: PostSummary[]): NewsPost[] =>
    list.slice(0, 4).map((p) => ({ title: p.title, date: p.date, banner: p.banner, category: p.categories[0] ?? null, path: p.path }));
  const blog = (name: CategoryName) => ({ name: name as string, posts: pick(posts.filter((p) => p.categories.includes(name))) });
  const network = { name: "Network", posts: pick(posts.filter((p) => /^State of the Network\b/i.test(p.title))) };
  const workshops = {
    name: "Workshops",
    posts: allEvents()
      .filter((e) => e.kind === "Workshop")
      .slice(0, 4)
      .map((e) => ({
        title: e.title,
        date: e.date,
        // The workshop's banner from the social assets' Workshops row (public/images/events/banners/), else its event picture.
        banner: existsSync(join(process.cwd(), "public", workshopBanner(e.date))) ? workshopBanner(e.date) : e.image,
        category: "Workshop",
        // Straight to the recording (Gasper, 24 Oct); a workshop without one opens the Events page's workshops.
        path: e.links.find((l) => /recording/i.test(l.label))?.href ?? "/events/workshops/",
      })),
  };
  const tabs = [blog("Development updates"), blog("Events"), network, workshops, blog("Ecosystem")].filter((t) => t.posts.length > 0);
  // All first, at every width: it is the default view, and last it sat off the scrolling row at 390
  // and wrapped to a second row at 1024 (Andrea, #75).
  return [{ name: "All", posts: pick(posts) }, ...tabs];
}

export const getStaticProps: GetStaticProps<{ sla: Sla; news: NewsTab[] }> = async () => ({ props: { sla: await loadSla(), news: newsTabs() } });
