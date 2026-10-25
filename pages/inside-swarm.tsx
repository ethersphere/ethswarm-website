import Head from "next/head";
import { ArchitectureStory } from "@/components/sections/LeadStory";
import { Bee } from "@/components/inside-swarm/Bee";
import { Comparison } from "@/components/inside-swarm/Comparison";
import { DataMoves } from "@/components/inside-swarm/DataMoves";
import { Glance } from "@/components/inside-swarm/Glance";
import { Hero } from "@/components/inside-swarm/Hero";
import { Incentives } from "@/components/inside-swarm/Incentives";
import { Privacy } from "@/components/inside-swarm/Privacy";
import { Possibility } from "@/components/sections/Possibility";
import { WhereToGoNext } from "@/components/sections/WhereToGoNext";
import { possibility } from "@/data/inside-swarm";
import { possibilityStories } from "@/data/possibility";

/*
 * Inside Swarm, from the Figma frame "inside swarm — full page, rules applied" (7649:9878,
 * #18). Sections meet on the frame's rules: a tapering horizon or a plain closing line.
 */
export default function InsideSwarmPage() {
  return (
    <>
      <Head>
        <title>Inside Swarm · Swarm</title>
        <meta
          name="description"
          content="How Swarm works: content addressing, the Bee client, how data moves through the network, its incentives and its privacy primitives."
        />
      </Head>
      <Hero />
      <div aria-hidden="true" className="horizon-rule" />
      <Glance />
      <div className="border-t border-line-read">
        <Bee />
      </div>
      {/* At 390 the frame closes the Bee client on a plain line and opens Incentive design on
          the horizon and a plain line (8034:6542, 8034:6622/6623); at desktop the horizon after Bee. */}
      <div aria-hidden="true" className="horizon-rule max-md:hidden" />
      <div aria-hidden="true" className="h-px bg-line-read md:hidden" />
      <DataMoves />
      <div aria-hidden="true" className="horizon-rule md:hidden" />
      <div className="border-t border-line-read">
        <Incentives />
      </div>
      <div aria-hidden="true" className="horizon-rule" />
      <Privacy />
      <div className="border-t border-line-read">
        <Possibility label={possibility.label} title={possibility.title} text={possibility.text} stories={possibilityStories} card={ArchitectureStory} />
      </div>
      <div className="border-t border-line-read" />
      <div aria-hidden="true" className="horizon-rule" />
      <Comparison />
      <WhereToGoNext page="/inside-swarm" />
    </>
  );
}
