import Head from "next/head";
import { Hero } from "@/components/collaborations/Hero";
import { Projects } from "@/components/collaborations/Projects";
import { Rows } from "@/components/collaborations/Rows";
import { ThisMonth } from "@/components/collaborations/ThisMonth";
import { WhereToGoNext } from "@/components/sections/WhereToGoNext";
import { clients, horizon } from "@/data/collaborations";

/* Collaborations, from the Figma frame "collaborations — dark pass" (7523:2789, #10). */
export default function CollaborationsPage() {
  return (
    <>
      <Head>
        <title>Collaborations · Swarm</title>
        <meta
          name="description"
          content="The teams building with Swarm: grantees, fellows, ecosystem partners and independent developers, grouped by what they use the network for."
        />
      </Head>
      <Hero />
      <ThisMonth />
      <Rows id="client-implementations" label="Client implementations" title="Rebuilding the client" rows={clients} />
      <Projects />
      <Rows id="on-the-horizon" label="On the horizon" title="What’s about to ship" rows={horizon} spacious className="pb-40" />
      <WhereToGoNext page="/collaborations" />
    </>
  );
}
