import Head from "next/head";
import { Hero } from "@/components/access/Hero";
import { Direct, Indirect } from "@/components/access/Sections";
import { WhereToGoNext } from "@/components/sections/WhereToGoNext";

/*
 * Access, from the Figma frame "Access Swarm" (7940:5320, #28): two ways in, running a
 * client yourself or using an on-ramp. Sections meet on plain closing lines. Desktop only
 * for now (no narrow version in the frame).
 */
export default function AccessPage() {
  return (
    <>
      <Head>
        <title>Access · Swarm</title>
        <meta
          name="description"
          content="Two ways onto Swarm: run a client yourself, on your machine or in your browser, or use an on-ramp that runs one for you."
        />
      </Head>
      <Hero />
      <Direct />
      <div className="border-t border-line-read">
        <Indirect />
      </div>
      <div className="border-t border-line-read">
        <WhereToGoNext page="/access" />
      </div>
    </>
  );
}
