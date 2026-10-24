import Head from "next/head";
import { Container } from "@/components/layout/Container";
import { FieldNotes } from "@/components/sections/FieldNotes";
import { WhereToGoNext } from "@/components/sections/WhereToGoNext";
import { GetBzz } from "@/components/tokenomics/GetBzz";
import { Glance } from "@/components/tokenomics/Glance";
import { Hero } from "@/components/tokenomics/Hero";
import { HowItWorks, Incentives, InPractice, Supply } from "@/components/tokenomics/Sections";
import { fieldNotes } from "@/data/tokenomics";

/*
 * Tokenomics, from the Figma frame "tokenomics_wireframe" (7871:13401, #25). Sections meet
 * on the frame's rules: a tapering horizon under the hero, plain closing lines between the rest.
 */
export default function TokenomicsPage() {
  return (
    <>
      <Head>
        <title>Tokenomics · Swarm</title>
        <meta
          name="description"
          content="The role of the BZZ token: how Swarm prices storage, rewards honest nodes, and keeps its supply fixed, and where to get BZZ."
        />
      </Head>
      <Hero />
      <div aria-hidden="true" className="horizon-rule" />
      <Glance />
      <div className="border-t border-line-read">
        <HowItWorks />
      </div>
      <div className="border-t border-line-read">
        <Incentives />
      </div>
      <Supply />
      <InPractice />
      <GetBzz />
      <Container>
        <FieldNotes notes={fieldNotes} id="tokenomics-field-notes" className="mt-0 pt-20 pb-40 max-md:pt-14 max-md:pb-14" closed />
      </Container>
      <WhereToGoNext page="/tokenomics" />
    </>
  );
}
