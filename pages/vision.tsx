import Head from "next/head";
import { Commons, Hero, Inherited, Manifesto, Principles, Sovereign } from "@/components/vision/Sections";
import { VisionStory } from "@/components/sections/LeadStory";
import { Possibility } from "@/components/sections/Possibility";
import { WhereToGoNext } from "@/components/sections/WhereToGoNext";
import { possibilityStories } from "@/data/possibility";
import { possibility } from "@/data/vision";

/*
 * Vision, from the Figma frame "vision — dark pass" (7649:10215, #17): one vertical stack
 * with no gaps; sections meet on the frame's rules. "Historical roadmap" is switched off, and
 * "Towards a sovereign web" until its video exists. At 390 from VISION · 390 (8034:5690, #48).
 */
const SHOW_SOVEREIGN = false;

export default function VisionPage() {
  return (
    <>
      <Head>
        <title>Vision · Swarm</title>
        <meta
          name="description"
          content="Why Swarm exists: a web that serves the people, where data belongs to those who create it, built on architecture rather than policy."
        />
      </Head>
      <Hero />
      <div aria-hidden="true" className="horizon-rule" />
      <Inherited />
      {/* At 390 a plain closing line between the two (8034:5919); none at desktop. */}
      <div aria-hidden="true" className="h-px bg-line-read md:hidden" />
      <Commons />
      <div aria-hidden="true" className="horizon-rule" />
      <Principles />
      {/* "Towards a sovereign web" is hidden, not deleted (Andrea, #48): it was built around a video
          of the architecture behaving like a colony, which was never made. It goes back here, after
          the principles, if the video ships. */}
      {SHOW_SOVEREIGN && <Sovereign />}
      <div className="border-t border-line-read">
        <Possibility label={possibility.label} title={possibility.title} text={possibility.text} stories={possibilityStories} card={VisionStory} className="pb-30" />
      </div>
      <div aria-hidden="true" className="horizon-rule" />
      <Manifesto />
      <div className="border-t border-line-read">
        <WhereToGoNext page="/vision" />
      </div>
    </>
  );
}
