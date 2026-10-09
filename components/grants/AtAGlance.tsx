import { useId } from "react";
import { Container } from "@/components/layout/Container";
import { InfoCard } from "@/components/sections/InfoCard";
import { currentFocus, tiers } from "@/data/grants";

/** "Icon / At a glance" (Figma 7560:800): the hexagon with an aperture, one blade left dark. */
function GlanceIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" strokeWidth="1.5" aria-hidden="true" className="size-12 shrink-0 text-text-secondary">
      <path
        stroke="currentColor"
        d="M24 3 42.19 13.5v21L24 45 5.81 34.5v-21L24 3ZM32 24l-4-6.93h-8L16 24l4 6.93h8L32 24ZM24 3l4 14.07M5.81 13.5 20 17.07M5.81 34.5 16 24M24 45l-4-14.07M42.19 34.5 28 30.93"
      />
      <path className="text-text-muted" stroke="currentColor" d="M42.19 13.5 32 24" />
    </svg>
  );
}

/* The dot field behind the card (7558:2118) with its shade oval, as one cover-fitted layer. */
function GlanceArt() {
  const id = useId();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-2.5 h-[807px] overflow-hidden text-bg-page">
      <div className="art-dots-glance absolute inset-0 bg-cover bg-center bg-no-repeat" />
      <svg viewBox="0 0 1440 807" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <radialGradient id={`${id}shade`}>
            <stop offset="0" stopColor="currentColor" />
            <stop offset="0.235577" stopColor="currentColor" stopOpacity="0.939" />
            <stop offset="0.427885" stopColor="currentColor" />
            <stop offset="0.596154" stopColor="currentColor" stopOpacity="0.784" />
            <stop offset="0.74547" stopColor="currentColor" stopOpacity="0.575" />
            <stop offset="0.814887" stopColor="currentColor" stopOpacity="0.352" />
            <stop offset="0.884305" stopColor="currentColor" stopOpacity="0.156" />
            <stop offset="0.953722" stopColor="currentColor" stopOpacity="0.028" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="76.55" cy="784" rx="237.54" ry="96" transform="rotate(14.43 76.55 784)" fill={`url(#${id}shade)`} fillOpacity="0.7" />
      </svg>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="type-label text-green-name">{label}</dt>
      <dd className="type-h3 mt-2 text-text-primary">{value}</dd>
    </div>
  );
}

/* "At a glance" (Figma 7558:2117): the information card over the dot field. */
export function AtAGlance() {
  return (
    <section className="relative overflow-x-clip" aria-labelledby="grants-at-a-glance">
      <GlanceArt />
      {/* Page black behind the card, so the field darkens near it (7558:2120). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[30px] flex h-[767px] justify-center overflow-x-clip">
        <div className="w-[1120px] shrink-0 bg-bg-page blur-[45px]" />
      </div>
      <Container className="relative flex justify-center py-20">
        <div aria-hidden="true" className="vertical-rule absolute top-[-19.5px] left-[96.64%] hidden h-[986px] xl:block" />
        <InfoCard className="w-full max-w-[62.5rem] p-6 sm:p-10">
          <div className="flex items-center gap-4">
            <GlanceIcon />
            <h2 id="grants-at-a-glance" className="type-h2 text-text-primary">
              Grants at a glance
            </h2>
          </div>
          <hr className="mt-7 border-line-default" />

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <dl className="contents">
              <Stat label="Total grant pool" value="100,000 USDC" />
              <Stat label="Applications" value="OPEN" />
            </dl>
            <p className="type-body-small text-text-secondary">Grant amounts shown in USD for reference. Payments are made in BZZ.</p>
          </div>
          <hr className="mt-8 border-line-default" />

          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {tiers.map(({ glance }) => (
              <li key={glance.name}>
                <h3 className="type-h3 text-text-primary">{glance.name}</h3>
                <p className="type-body-small mt-2 text-text-secondary">{glance.range}</p>
                <p className="type-body-small mt-4 text-text-secondary">{glance.text}</p>
              </li>
            ))}
          </ul>
          <hr className="mt-8 border-line-default" />

          <h3 className="type-label mt-8 text-green-name">Current focus — high priority</h3>
          <ul className="type-body-small mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
            {currentFocus.map((focus) => (
              <li key={focus.name}>
                <p className="text-text-primary">{focus.name}</p>
                <p className="mt-2 text-text-secondary">{focus.text}</p>
              </li>
            ))}
          </ul>
        </InfoCard>
      </Container>
    </section>
  );
}
