import Head from "next/head";
import { BuildWith } from "@/components/developer-hub/BuildWith";
import { Hero } from "@/components/developer-hub/Hero";
import { Resources } from "@/components/developer-hub/Resources";
import { Why } from "@/components/developer-hub/Why";
import { DevelopmentStory } from "@/components/sections/LeadStory";
import { Possibility } from "@/components/sections/Possibility";
import { WhereToGoNext } from "@/components/sections/WhereToGoNext";
import { possibility } from "@/data/developer-hub";
import { possibilityStories } from "@/data/possibility";

/*
 * Developer Hub, from the Figma frame "developer hub — dark pass" (7802:7023, #23): why build
 * on Swarm, the stories read as development, everything to build with, and where to go
 * deeper. Sections meet on plain closing lines. Desktop only for now (responsive intent
 * below 1440 is not defined yet).
 */
export default function DeveloperHubPage() {
  return (
    <>
      <Head>
        <title>Developer Hub · Swarm</title>
        <meta
          name="description"
          content="Build on Swarm: encrypted access control, feeds, real-time messaging, and the apps, tools, libraries, APIs and clients you can use today."
        />
      </Head>
      <Hero />
      <Why />
      <div className="border-t border-line-read">
        <Possibility {...possibility} stories={possibilityStories} card={DevelopmentStory} />
      </div>
      <div className="border-t border-line-read">
        <BuildWith />
      </div>
      <div className="border-t border-line-read">
        <Resources />
      </div>
      <div className="border-t border-line-read">
        <WhereToGoNext page="/developer-hub" />
      </div>
    </>
  );
}
