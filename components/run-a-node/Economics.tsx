import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { MediaSlot } from "@/components/sections/MediaSlot";
import { ResourceRow } from "@/components/sections/ResourceRow";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { economics } from "@/data/run-a-node";

// At 390 the padding gives the inline links a 44 hit area; on an inline box it doesn't move the lines (#52).
const inline = "text-text-primary underline underline-offset-2 max-md:py-2.5";

/*
 * "Economics" (Figma 7802:6922): the two incentive systems with their animations, the
 * earnings outlook beside "Before you commit", the docs resources, and the node-type
 * prompt. Only the underlined words are links (#24).
 */
export function Economics() {
  return (
    <section aria-labelledby="economics">
      <Container className="py-20">
        <div className="max-w-[40.9375rem]">
          <SectionHeading id="economics" label={economics.label} title={economics.title} />
          <p className="type-body mt-4 text-text-secondary">{economics.text}</p>
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          {economics.incentives.map((card) => (
            <div key={card.label}>
              <h3 className="type-label text-text-muted">{card.label}</h3>
              <MediaSlot media={card.media} animation={card.animation} className="mt-6 max-w-none" />
              <p className="type-body-small mt-6 text-text-secondary">{card.text}</p>
            </div>
          ))}
        </div>
        <p className="type-body-small mt-6 max-w-[35.25rem] text-text-secondary">
          {economics.mechanism}{" "}
          <Link href="/tokenomics/" className={inline}>
            Tokenomics
          </Link>
          .
        </p>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="type-body space-y-3 text-text-secondary">
            {economics.outlook.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              {economics.reports.before}
              <a href={economics.reports.link.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                {economics.reports.link.label}
              </a>
              {economics.reports.after}
            </p>
          </div>
          <div className="border-l border-green-name px-4">
            <h3 className="type-h3 text-text-primary">{economics.commit.title}</h3>
            <p className="type-body mt-4 text-text-secondary">{economics.commit.question}</p>
            <div className="type-body-small mt-4 space-y-4 text-text-secondary">
              {economics.commit.items.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>

        <h3 className="type-h3 mt-12 text-text-primary">Resources</h3>
        <ul className="mt-4">
          {economics.resources.map((resource) => (
            <li key={resource.name} className="border-b border-line-default">
              <ResourceRow resource={resource} />
            </li>
          ))}
        </ul>

        <p className="type-body mt-12 max-w-[37.25rem] text-text-secondary">
          {economics.nodeTypes.text}
          <a href={economics.nodeTypes.link.href} target="_blank" rel="noopener noreferrer" className={inline}>
            {economics.nodeTypes.link.label}
          </a>
        </p>
      </Container>
    </section>
  );
}
