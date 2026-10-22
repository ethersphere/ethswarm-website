import Head from "next/head";
import { Masthead } from "@/components/blog/Masthead";
import { SectionHead } from "@/components/blog/PostRows";
import { Rich } from "@/components/foundation/Rich";
import { Container } from "@/components/layout/Container";
import { TextLink } from "@/components/sections/TextLink";
import { foundation } from "@/data/foundation";

/** The member's initials, standing in for the portrait until one is supplied. */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

/*
 * Foundation, from the lo-fi frame "about foundation + jobs" (6709:8261): the hero, then the
 * sections in the frame's order. No hi-fi frame yet, so it is drawn like the Reading Room
 * pages (Papers, the blog): the masthead over the paper surface. The council cards hold a
 * placeholder where each portrait goes (docs/missing-content.md).
 */
export default function FoundationPage() {
  const { council, connect } = foundation;
  return (
    <>
      <Head>
        <title>Swarm Foundation · Swarm</title>
        <meta name="description" content={foundation.text} />
      </Head>
      <Masthead art="category">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-green-name">{foundation.label}</p>
          <h1 className="type-h1 mt-2 text-text-primary">{foundation.title}</h1>
          <p className="type-body mt-8 text-text-secondary">{foundation.text}</p>
        </div>
      </Masthead>

      <div className="overflow-x-clip bg-paper-bg">
        <Container className="flex flex-col gap-20 pt-14 pb-24">
          {foundation.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-16">
              <SectionHead id={`${section.id}-title`}>{section.title}</SectionHead>
              <div className="mt-8 flex max-w-[720px] flex-col gap-4">
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="type-body text-paper-text-secondary">
                    <Rich text={p} />
                  </p>
                ))}
              </div>
            </section>
          ))}

          <section id={council.id} aria-labelledby="council-title" className="scroll-mt-16">
            <SectionHead id="council-title">{council.title}</SectionHead>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {council.members.map((m) => (
                <li key={m.name} className="flex flex-col">
                  <div
                    role="img"
                    aria-label={`Portrait of ${m.name} to come`}
                    className="flex aspect-[4/5] items-center justify-center border border-paper-line-strong bg-paper-surface"
                  >
                    <span aria-hidden="true" className="type-h2 text-paper-text-muted">
                      {initials(m.name)}
                    </span>
                  </div>
                  <p className="type-h3 mt-4 text-paper-text-primary">{m.name}</p>
                  <p className="type-label-value mt-1 text-paper-text-muted">{m.role}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id={connect.id} aria-labelledby="connect-title" className="scroll-mt-16">
            <SectionHead id="connect-title">{connect.title}</SectionHead>
            <dl className="mt-8 grid max-w-[720px] gap-6 sm:grid-cols-[160px_1fr]">
              <dt className="type-label text-paper-text-muted">Email</dt>
              <dd className="type-body text-paper-text-secondary">
                <a href={`mailto:${connect.email}`} className="text-paper-text-primary underline underline-offset-2 hover:no-underline">
                  {connect.email}
                </a>
              </dd>
              <dt className="type-label text-paper-text-muted">Address</dt>
              <dd className="type-body text-paper-text-secondary">
                {connect.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
              <dt className="type-label text-paper-text-muted">UID registration number</dt>
              <dd className="type-body text-paper-text-secondary">{connect.uid}</dd>
            </dl>
          </section>

          <section aria-labelledby="join-title">
            <SectionHead id="join-title">Join the team</SectionHead>
            <p className="type-body mt-8 max-w-[720px] text-paper-text-secondary">
              The Swarm Foundation is made by an international team of visionaries, developers, scientists, sysadmins, operation managers, graphic designers and even international artists.
            </p>
            <div className="mt-6">
              <TextLink label="See open positions" href="/jobs/" kind="internal" className="text-paper-text-secondary hover:text-paper-text-primary" />
            </div>
          </section>
        </Container>
      </div>
    </>
  );
}
