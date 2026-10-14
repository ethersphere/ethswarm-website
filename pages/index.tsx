import type { GetStaticProps } from "next";
import Head from "next/head";
import { Book } from "@/components/landing/Book";
import { Ecosystem } from "@/components/landing/Ecosystem";
import { Hero } from "@/components/landing/Hero";
import { Principles } from "@/components/landing/Principles";
import { WhyCarousel } from "@/components/landing/WhyCarousel";
import { Possibility } from "@/components/sections/Possibility";
import { possibility } from "@/data/landing";
import { possibilityStories } from "@/data/possibility";
import { loadSla, type Sla } from "@/lib/sla/load";

/*
 * Landing, from the Figma frame "landing — dark pass" (7669:10385, #16). Sections meet on
 * the frame's rules: a tapering horizon (.horizon-rule) or a plain closing line. "Swarm
 * news" is left out until its content exists (docs/missing-content.md).
 */
export default function Home({ sla }: { sla: Sla }) {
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
    </>
  );
}

export const getStaticProps: GetStaticProps<{ sla: Sla }> = async () => ({ props: { sla: await loadSla() } });
