import Head from "next/head";
import { Community } from "@/components/run-a-node/Community";
import { Economics, NarrowResources } from "@/components/run-a-node/Economics";
import { Glance } from "@/components/run-a-node/Glance";
import { Hero } from "@/components/run-a-node/Hero";
import { Personas } from "@/components/run-a-node/Personas";
import { Tools } from "@/components/run-a-node/Tools";
import { WhereToGoNext } from "@/components/sections/WhereToGoNext";

/*
 * Run a Node, from the Figma frames "Run a Node — Closed state" (7802:6825) and "Open
 * state" (7802:7130), #24. Sections meet on the frame's rules: a tapering horizon, then a
 * plain closing line.
 */
export default function RunANodePage() {
  return (
    <>
      <Head>
        <title>Run a Node · Swarm</title>
        <meta
          name="description"
          content="Run a Swarm node: what it takes, what it pays, and the route that fits you, from a home setup to a multi-node operation."
        />
      </Head>
      <Hero />
      <div aria-hidden="true" className="horizon-rule" />
      <Glance />
      <div aria-hidden="true" className="horizon-rule" />
      <div className="border-t border-line-read">
        <Economics />
        <NarrowResources />
      </div>
      <div aria-hidden="true" className="horizon-rule" />
      <Personas />
      <div aria-hidden="true" className="horizon-rule" />
      <div className="border-t border-line-read">
        <Tools />
      </div>
      <div aria-hidden="true" className="horizon-rule" />
      <Community />
      <WhereToGoNext page="/run-a-node" />
    </>
  );
}
