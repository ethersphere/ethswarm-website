import Head from "next/head";
import { Masthead } from "@/components/blog/Masthead";
import { SectionHead } from "@/components/blog/PostRows";
import { Rich } from "@/components/foundation/Rich";
import { Container } from "@/components/layout/Container";
import { TextLink } from "@/components/sections/TextLink";
import { jobs } from "@/data/foundation";

/*
 * Jobs, from the "Join the team" part of the lo-fi frame "about foundation + jobs"
 * (6709:8261), drawn like the Foundation page. Copy as on www.ethswarm.org/jobs.
 */
export default function JobsPage() {
  return (
    <>
      <Head>
        <title>Jobs · Swarm</title>
        <meta name="description" content={jobs.text} />
      </Head>
      <Masthead art="category">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-green-name">{jobs.label}</p>
          <h1 className="type-h1 mt-2 text-text-primary">{jobs.title}</h1>
          <p className="type-body mt-8 text-text-secondary">{jobs.text}</p>
        </div>
      </Masthead>
      <div className="overflow-x-clip bg-paper-bg">
        <Container className="flex flex-col gap-16 pt-14 pb-24">
          <section aria-labelledby="openings-title">
            <SectionHead id="openings-title">Open positions</SectionHead>
            <p className="type-h3 mt-8 text-paper-text-primary">{jobs.openings}</p>
            <div className="mt-6 flex max-w-[720px] flex-col gap-4">
              {jobs.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="type-body text-paper-text-secondary">
                  <Rich text={p} />
                </p>
              ))}
            </div>
            <div className="mt-8">
              <TextLink label="Swarm Foundation" href="/foundation/" kind="internal" className="text-paper-text-secondary hover:text-paper-text-primary" />
            </div>
          </section>
        </Container>
      </div>
    </>
  );
}
