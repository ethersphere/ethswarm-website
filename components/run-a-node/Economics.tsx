import { Fragment, useState } from "react";
import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { MediaSlot } from "@/components/sections/MediaSlot";
import { ResourceRow } from "@/components/sections/ResourceRow";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { economics } from "@/data/run-a-node";
import { cn } from "@/utils/cn";

// At 390 the padding gives the inline links a 44 hit area; on an inline box it doesn't move the lines (#52).
const inline = "text-text-primary underline underline-offset-2 max-md:py-2.5";

/*
 * "Economics" (Figma 7802:6922): the two incentive systems with their animations, the
 * earnings outlook beside "Before you commit", the docs resources, and the node-type
 * prompt. Only the underlined words are links (#24).
 *
 * At 390 (8090:10425, #52) the two systems are tabs, one at a time, from the step index
 * Tokenomics' Incentive mechanics uses (both fit the column, nothing scrolls); what to expect
 * and what it costs follow below them after a column-width rule, and Resources is a section of
 * its own after this one (<NarrowResources />). Gaps: 32 to the tabs, 24 to the panel, 32 to
 * the onward link, 48 at the two group breaks.
 */
export function Economics() {
  const [current, setCurrent] = useState(0);
  return (
    <section aria-labelledby="economics">
      <Container className="py-20">
        <div className="max-w-[40.9375rem]">
          <SectionHeading id="economics" label={economics.label} title={economics.title} />
          <p className="type-body mt-4 text-text-secondary">{economics.text}</p>
        </div>

        <noscript>
          <style>{".economics-tabs{display:none!important}.economics-system{display:block!important}"}</style>
        </noscript>
        <div className="economics-tabs mt-8 md:hidden">
          <div aria-hidden="true" className="tapering-rule" />
          <div role="tablist" aria-label="Incentive systems" className="flex h-14 items-center gap-2">
            {economics.incentives.map((card, i) => (
              <Fragment key={card.label}>
                {i > 0 && (
                  <span aria-hidden="true" className="type-label text-text-secondary">
                    ·
                  </span>
                )}
                <button
                  type="button"
                  role="tab"
                  id={`economics-tab-${i}`}
                  aria-selected={i === current}
                  aria-controls={`economics-${i}`}
                  onClick={() => setCurrent(i)}
                  className={cn("type-label -my-3.5 h-11 cursor-pointer whitespace-nowrap", i === current ? "text-text-primary" : "text-text-secondary hover:text-text-primary")}
                >
                  {"tab" in card ? card.tab : card.label}
                </button>
              </Fragment>
            ))}
          </div>
          <div aria-hidden="true" className="tapering-rule" />
        </div>
        <div className="mt-12 grid gap-12 max-md:mt-6 md:grid-cols-2 md:gap-16">
          {economics.incentives.map((card, i) => (
            <div key={card.label} id={`economics-${i}`} className={cn("economics-system", i !== current && "max-md:hidden")}>
              <h3 className="type-label text-text-muted max-md:sr-only">{card.label}</h3>
              <MediaSlot media={card.media} animation={card.animation} className="mt-6 max-w-none max-md:mt-0" />
              <p className="type-body-small mt-6 text-text-secondary">{card.text}</p>
            </div>
          ))}
        </div>
        <p className="type-body-small mt-6 max-w-[35.25rem] text-text-secondary max-md:mt-8">
          {economics.mechanism}{" "}
          <Link href="/tokenomics/" className={inline}>
            Tokenomics
          </Link>
          .
        </p>

        <hr className="mt-12 border-line-default md:hidden" />
        <div className="mt-12 grid gap-12 max-md:gap-8 md:grid-cols-2 md:gap-16">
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
              {/* At 390 each cost leads on its name, in medium (8090:10425). */}
              {economics.commit.items.map((item) => {
                const at = item.indexOf(":") + 1;
                return (
                  <p key={item}>
                    <span className="max-md:font-medium">{item.slice(0, at)}</span>
                    {item.slice(at)}
                  </p>
                );
              })}
            </div>
          </div>
        </div>

        <div className="max-md:hidden">
          <h3 className="type-h3 mt-12 text-text-primary">Resources</h3>
          <ResourceList />
        </div>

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

function ResourceList({ className }: { className?: string }) {
  return (
    <ul className={cn("mt-4", className)}>
      {economics.resources.map((resource) => (
        <li key={resource.name} className="border-b border-line-default">
          <ResourceRow resource={resource} />
        </li>
      ))}
    </ul>
  );
}

/*
 * Resources at 390 (8090:10425, #52): a section of its own after Economics, in the form of
 * Developer Hub's (no eyebrow, rows leading at 16 over their descriptions). The same rows as
 * the desktop list inside Economics, which search reads instead.
 */
export function NarrowResources() {
  return (
    <section aria-labelledby="economics-resources" data-pagefind-ignore className="md:hidden">
      <Container className="py-20">
        <h2 id="economics-resources" className="type-h2 text-text-primary">
          Resources
        </h2>
        <ResourceList className="mt-8" />
      </Container>
    </section>
  );
}
