import { Fragment, useState } from "react";
import { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { TextLink } from "@/components/sections/TextLink";
import { cn } from "@/utils/cn";
import { howItWorks, incentives, inPractice, supply, type Contract, type Lead } from "@/data/tokenomics";

/** A paragraph whose lead-in is in text/primary, the rest in the paragraph's own colour. */
function Led({ lead, text, className }: Lead & { className?: string }) {
  return (
    <p className={className}>
      {lead && <span className="font-medium text-text-primary">{lead}</span>}
      {text}
    </p>
  );
}

const LOOP_TONE = { primary: "fill-text-primary", secondary: "fill-text-secondary", strong: "fill-line-strong", green: "fill-green-name" };

/*
 * The value flow at 390 (8079:9628, #49): a portrait drawing of its own, with its eighteen labels
 * as text over it (an SVG on the drawing's 342 × 960 grid, so they scale with it). The
 * landscape image's alt text already says it all, so this one is read the same way.
 */
function NarrowLoop() {
  return (
    <div className="relative mt-6 md:hidden">
      <img
        src={sitePath("/images/tokenomics/value-loop-390.webp")}
        srcSet={`${sitePath("/images/tokenomics/value-loop-390.webp")} 1x, ${sitePath("/images/tokenomics/value-loop-390-2x.webp")} 2x`}
        alt=""
        width={342}
        height={960}
        loading="lazy"
        className="h-auto w-full"
      />
      <svg viewBox="0 0 342 960" role="img" aria-label={howItWorks.loop.alt} data-pagefind-ignore className="absolute inset-0 size-full">
        {howItWorks.loop.narrow.map(([label, x, y, kind, tone]) => (
          <text key={label} x={x} y={y} className={cn(LOOP_TONE[tone], kind === "step" ? "font-display text-[13.154px]" : "font-mono text-[9.646px]")}>
            {label}
          </text>
        ))}
      </svg>
    </div>
  );
}

/*
 * "How it works" (Figma 7871:13487): the mechanism in two columns, then the value flow.
 * At 390 (8079:9512) the columns stack, 40 apart.
 */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works">
      <Container className="py-30">
        <SectionHeading id="how-it-works" label={howItWorks.label} title={howItWorks.title} />
        <div className="mt-8 grid gap-8 max-md:gap-10 md:grid-cols-2 md:gap-10">
          <div className="space-y-6 text-text-secondary">
            <Led {...howItWorks.left[0]} className="type-body" />
            <Led {...howItWorks.left[1]} className="type-body-small" />
          </div>
          <div className="type-body-small space-y-6 text-text-secondary">
            {howItWorks.right.map((p) => (
              <Led key={p.lead} {...p} />
            ))}
          </div>
        </div>
        {/* 64 above at 390, as drawn (8079:9512); the narrow section rule would make it 56. */}
        <figure className="pt-16 max-md:pt-16!">
          <h3 className="type-h3 text-text-primary">{howItWorks.loop.title}</h3>
          {/* A generated image, its labels part of the picture (implementation note). */}
          <img
            src={sitePath("/images/tokenomics/value-loop.webp")}
            srcSet={`${sitePath("/images/tokenomics/value-loop.webp")} 1x, ${sitePath("/images/tokenomics/value-loop-2x.webp")} 2x`}
            alt={howItWorks.loop.alt}
            width={1160}
            height={675}
            loading="lazy"
            className="mt-6 h-auto w-full max-md:hidden"
          />
          <NarrowLoop />
          <figcaption className="mt-6 max-w-[634px] border-l-2 border-green-name px-4 max-md:border-l">
            <Led {...howItWorks.loop.close} className="type-body-small text-text-secondary" />
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

/** A smart contract: its name (with its mark once it has a destination) and what it does. */
function ContractRow({ name, text, href }: Contract) {
  return (
    <li>
      {href ? <TextLink label={name} href={href} className="type-body! text-text-primary" /> : <p className="type-body text-text-primary">{name}</p>}
      <p className="type-body-small text-text-secondary">{text}</p>
    </li>
  );
}

/*
 * "Incentive mechanics" (Figma 7871:13507): storage and bandwidth, each with its contracts. At 768 two
 * columns, not tabs, the heading blocks one height and the texts one height, so each column's text and
 * its contracts start level with the other's (8136:6207, Andrea #74).
 */
export function Incentives() {
  const [current, setCurrent] = useState(0);
  return (
    <section aria-labelledby="incentive-mechanics">
      <Container className="py-20">
        <SectionHeading id="incentive-mechanics" label={incentives.label} title={incentives.title} />
        {/* At 390 (8079:9512, #49) the two systems are tabs, one at a time, chosen from the step
            index Build with and What's being built use: between two tapering rules, a middle dot
            between them, the current one lit. Both fit the column, so nothing scrolls. Without
            JavaScript both are shown. */}
        <noscript>
          <style>{".incentive-tabs{display:none!important}.incentive-system{display:flex!important}"}</style>
        </noscript>
        <div className="incentive-tabs mt-12 md:hidden">
          <div aria-hidden="true" className="tapering-rule" />
          <div role="tablist" aria-label={incentives.title} className="flex h-14 items-center gap-2">
            {incentives.systems.map((system, i) => (
              <Fragment key={system.label}>
                {i > 0 && (
                  <span aria-hidden="true" className="type-label font-normal text-text-secondary">
                    ·
                  </span>
                )}
                <button
                  type="button"
                  role="tab"
                  id={`incentive-tab-${i}`}
                  aria-selected={i === current}
                  aria-controls={`incentive-${i}`}
                  onClick={() => setCurrent(i)}
                  className={cn("type-label -my-3.5 h-11 cursor-pointer whitespace-nowrap", i === current ? "text-text-primary" : "font-normal text-text-secondary hover:text-text-primary")}
                >
                  {system.label}
                </button>
              </Fragment>
            ))}
          </div>
          <div aria-hidden="true" className="tapering-rule" />
        </div>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
          {incentives.systems.map((system, i) => (
            <div key={system.label} id={`incentive-${i}`} className={cn("incentive-system flex flex-col gap-9", i !== current && "max-md:hidden")}>
              <div>
                <p className="type-label text-text-muted">{system.label}</p>
                <h3 className="type-h3 mt-2 text-text-primary md:max-lg:min-h-14">{system.title}</h3>
                {/* Both columns keep the same height, so the rules line up (244 in the frame). */}
                <div className="type-body mt-6 space-y-4 text-text-secondary md:max-lg:min-h-[23.75rem] lg:min-h-[244px]">
                  {system.text.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
              <hr className="border-line-default" />
              <div>
                <p className="type-label text-text-muted">{system.contractsLabel}</p>
                <ul className="mt-4 space-y-4">
                  {system.contracts.map((contract) => (
                    <ContractRow key={contract.name} {...contract} />
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* "Supply mechanics" (Figma 7871:13557): fixed supply beside the research box, then the ledger. */
export function Supply() {
  const r = supply.research;
  return (
    <section aria-labelledby="supply-mechanics">
      {/* At 390 (8079:9512, #49) the ledger follows the text and the research card closes the section, 40 apart. */}
      <Container className="py-20 max-md:flex max-md:flex-col">
        <SectionHeading id="supply-mechanics" label={supply.label} title={supply.title} />
        <div className="mt-8 grid items-start gap-10 max-md:contents md:grid-cols-2">
          <div className="type-body space-y-3 text-text-secondary max-md:mt-8">
            {supply.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {/* At 390 the text box is 294, as drawn (Figma's stroke takes no room; the CSS border does). */}
          <aside className="border border-line-default bg-bg-surface p-6 max-md:order-1 max-md:mt-10 max-md:p-[23px]">
            <p className="type-label text-text-muted">{r.label}</p>
            <h3 className="type-h2 mt-3 text-text-primary">{r.title}</h3>
            <div className="type-body mt-8 space-y-3 text-text-secondary">
              {r.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="type-label mt-8 text-text-muted">{r.next.label}</p>
            <p className="type-body-small mt-1 text-text-secondary">{r.next.text}</p>
          </aside>
        </div>
        <dl className="mt-8 max-w-[35rem] divide-y divide-line-default pt-4 max-md:mt-10">
          {supply.ledger.map((row) => (
            <div key={row.label} className="py-4">
              <dt className="type-label text-text-muted">{row.label}</dt>
              <dd className="type-body-small mt-2 text-text-secondary">
                <span className="font-medium text-text-primary">{row.lead}</span>
                {row.text}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/* "BZZ in practice" (Figma 7871:13592): two routes, each with where to go next. */
export function InPractice() {
  return (
    <section aria-labelledby="bzz-in-practice">
      <Container className="py-20">
        <SectionHeading id="bzz-in-practice" label={inPractice.label} title={inPractice.title} />
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
          {inPractice.routes.map((route) => (
            <div key={route.label} className="flex flex-col">
              <p className="type-label text-text-muted">{route.label}</p>
              <h3 className="type-h3 mt-2 text-text-primary">{route.title}</h3>
              <p className="type-body mt-6 text-text-secondary lg:min-h-[112px]">{route.text}</p>
              {/* The frame's CTA /Tertiary keeps a 36px box, the label centred in it; 8 under the text at 390 (8079:9512). */}
              <div className="mt-12 flex h-9 items-center max-md:mt-2">
                <TextLink {...route.link} />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
