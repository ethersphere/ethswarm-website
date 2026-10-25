import Head from "next/head";
import { AtAGlance } from "@/components/grants/AtAGlance";
import { Funded } from "@/components/grants/Funded";
import { Hero } from "@/components/grants/Hero";
import { OtherWays } from "@/components/grants/OtherWays";
import { Process } from "@/components/grants/Process";
import { Support } from "@/components/grants/Support";
import { Tiers } from "@/components/grants/Tiers";
import { WhereToGoNext } from "@/components/sections/WhereToGoNext";

/* Grants & Funding, from the Figma frame "grants — dark pass" (7558:2097, #11). */
export default function GrantsPage() {
  return (
    <>
      <Head>
        <title>Grants &amp; Funding · Swarm</title>
        <meta
          name="description"
          content="The Swarm Foundation funds work that advances what's possible on the network: three grant tiers, how to apply, and what gets funded."
        />
      </Head>
      <Hero />
      <AtAGlance />
      <Tiers />
      <Process />
      <Funded />
      <Support />
      <OtherWays />
      <WhereToGoNext page="/grants" />
    </>
  );
}
