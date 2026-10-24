import { Fragment } from "react";
import { Cta } from "@/components/Cta";
import Link, { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { MediaSlot } from "@/components/sections/MediaSlot";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { commons, hero, inherited, manifesto, principles, sovereign } from "@/data/vision";
import { cn } from "@/utils/cn";

/*
 * Vision (Figma 7649:10215, #17). The page is one vertical stack with no gap between
 * sections: every section's spacing lives inside it (#17), so nothing here adds a margin
 * between sections.
 */

/* The hero: artwork, its two fades and the oval behind the copy, exported as one layer. */
export function Hero() {
  return (
    <section data-hero className="relative min-h-[810px]">
      <div aria-hidden="true" className="art-vision-hero pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat" />
      <Container className="relative pt-24 pb-20 sm:pt-60">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-text-label">{hero.label}</p>
          <h1 className="type-h1 mt-2 text-text-primary">{hero.title}</h1>
          <p className="type-body mt-8 text-text-secondary">{hero.text}</p>
        </div>
      </Container>
    </section>
  );
}

/*
 * "Why decentralization matters" (7649:10233): three rows of text beside a media slot, alternating sides.
 * At 390 (8034:5704) the layout is editorial: no media (the graphics were never made; Andrea, #48),
 * each row opening on its first sentence as a lead line, 20 above the rest.
 */
const lead = (p: string) => {
  const end = p.indexOf(". ") + 1;
  return end > 0 ? [p.slice(0, end), p.slice(end + 1)] : [p, ""];
};

export function Inherited() {
  return (
    <section className="py-20" aria-labelledby="the-web-we-inherited">
      <Container>
        <SectionHeading id="the-web-we-inherited" label={inherited.label} title={inherited.title} />
        <div className="mt-16 flex flex-col gap-12">
          {inherited.rows.map((row, i) => (
            <div
              key={i}
              className={cn("flex flex-col gap-10 xl:flex-row xl:items-stretch xl:justify-between", i === 1 && "xl:flex-row-reverse")}
            >
              <div className="flex flex-col gap-3 xl:w-[540px] xl:shrink-0 xl:self-center">
                {/* The frame's first row puts 16 between its first two paragraphs, 12 elsewhere. */}
                {row.text.map((p, j) => (
                  <p key={p} className={cn("type-body text-text-secondary", i === 0 && j === 1 && "max-md:mt-1 xl:mt-1")}>
                    {j === 0 ? (
                      <>
                        <span className="max-md:type-voice-line max-md:mb-5 max-md:block">{lead(p)[0]}</span> {lead(p)[1]}
                      </>
                    ) : (
                      p
                    )}
                  </p>
                ))}
                {row.quote && <p className="type-voice-line my-1 border-l border-green-name px-4 text-text-secondary">{row.quote}</p>}
                {row.after?.map((p) => (
                  <p key={p} className="type-body text-text-secondary">
                    {p}
                  </p>
                ))}
              </div>
              <MediaSlot media={row.media} surface className="min-h-[254px] max-md:hidden xl:w-[548px] xl:shrink-0" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/*
 * "The collective mind of the internet" (7649:10261): the argument beside the lattice render.
 * At 390 (8034:5729) the render comes back as three slices of one picture, each closing a part
 * of the argument (after the second, third and fifth paragraphs), 24 under it; parts 48 apart.
 */
const LATTICE_AFTER: Record<number, number> = { 1: 1, 2: 2, 4: 3 };
const LATTICE_GAP = ["", "", "max-md:mt-12", "max-md:mt-12", "max-md:mt-4"];

export function Commons() {
  return (
    <section className="relative overflow-hidden py-20" aria-labelledby="the-collective-mind-of-the-internet">
      <Container className="relative">
        <div className="max-w-[33.75rem]">
          <SectionHeading id="the-collective-mind-of-the-internet" label={commons.label} title={commons.title} />
        </div>
        <div className="mt-16 flex flex-col gap-12 xl:flex-row xl:justify-between">
          <div className="flex flex-col gap-3 max-md:gap-0 xl:w-[540px]">
            {commons.text.map((p, i) => (
              <Fragment key={i}>
                <p className={cn("type-body text-text-secondary", i === 1 && "max-md:mt-3", LATTICE_GAP[i], (i === 2 || i === 3) && "lg:mt-9", i === 4 && "lg:mt-1")}>{p}</p>
                {LATTICE_AFTER[i] && (
                  <img
                    src={sitePath(`/images/vision/lattice-390-${LATTICE_AFTER[i]}.webp`)}
                    alt=""
                    width={342}
                    height={192}
                    loading="lazy"
                    className="mt-6 h-auto w-full md:hidden"
                  />
                )}
              </Fragment>
            ))}
          </div>
          <img
            src={sitePath("/images/vision/collective-lattice.webp")}
            alt=""
            width={548}
            height={740}
            loading="lazy"
            className="hidden h-[740px] w-[548px] shrink-0 xl:block"
          />
        </div>
      </Container>
    </section>
  );
}

/* "Towards a sovereign web" (7649:10286): the statement beside the video slot. */
export function Sovereign() {
  return (
    <section className="py-20" aria-labelledby="towards-a-sovereign-web">
      <Container className="flex flex-col gap-10 xl:flex-row xl:justify-between">
        <div className="xl:w-[540px]">
          <div className="max-w-[22.3rem]">
            <SectionHeading id="towards-a-sovereign-web" label={sovereign.label} title={sovereign.title} />
          </div>
          <p className="type-body mt-8 whitespace-pre-line text-text-secondary">{sovereign.text}</p>
        </div>
        <MediaSlot media={sovereign.media} surface className="min-h-[356px] xl:w-[548px] xl:shrink-0" />
      </Container>
    </section>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 6 11" fill="none" stroke="currentColor" aria-hidden="true" className="h-2.5 w-[5px] shrink-0 text-accent-default group-hover:text-accent-hover group-hover:[stroke-width:1.5]">
      <path d="M.5.5 5 5.5.5 10.5" />
    </svg>
  );
}

/*
 * "Design principles" (7649:10298): four outlined cards over one artwork (the cluster
 * render, masked to the cards and shaded, exported with the section's shades).
 * The reading lines have no recorded destination yet: plain text.
 * At 390 (8034:5775) the cards are scaled down, the text from the top in a 206 column, the
 * artwork running on from card to card (one picture, cut per card, with its shades).
 */
const PANELS = ["art-vision-principle-1", "art-vision-principle-2", "art-vision-principle-3", "art-vision-principle-4"];

export function Principles() {
  return (
    <section className="relative overflow-hidden py-20" aria-labelledby="design-principles">
      <div aria-hidden="true" className="art-vision-principles pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat max-xl:hidden" />
      <Container className="relative">
        <div className="max-w-[45.6rem]">
          <SectionHeading id="design-principles" label={principles.label} title={principles.title} />
          <p className="type-body mt-8 text-text-secondary">{principles.text}</p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.cards.map((card, i) => (
            <li key={card.title} className="relative isolate flex min-h-[460px] flex-col justify-end border border-line-default p-6 max-md:min-h-0 max-md:justify-start max-md:*:max-w-[206px]">
              {/* Below 1280 the cards move off the panels of the section's picture: each carries its own. */}
              <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 -z-10 bg-cover bg-top bg-no-repeat xl:hidden", PANELS[i])} />
              <h3 className="type-h3 text-text-primary">{card.title}</h3>
              <p className="type-body-small mt-4 text-text-secondary">{card.text}</p>
              {card.action.href ? (
                <Link
                  href={card.action.href}
                  className="group type-link mt-4 flex items-center gap-1.5 pt-4 text-text-secondary outline-none hover:font-medium hover:text-text-primary focus-visible:outline-1 focus-visible:outline-text-primary"
                >
                  {card.action.label}
                  <Chevron />
                </Link>
              ) : (
                <p className="type-link mt-4 flex items-center gap-1.5 pt-4 text-text-secondary">{card.action.label}</p>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/*
 * "Manifesto" (7649:10374): the artwork seen through the dot field, its fades and the oval, as one layer.
 * At 390 (8034:5894) the artwork frames the copy from above instead of sitting behind it: a band
 * at the top of the column, the label starting 145 down, the column's edge rule beside it.
 */
export function Manifesto() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="manifesto">
      <div aria-hidden="true" className="art-vision-manifesto pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat max-md:hidden" />
      <div aria-hidden="true" className="art-vision-manifesto-390 pointer-events-none absolute inset-x-0 top-0 aspect-[390/252] bg-cover bg-top bg-no-repeat md:hidden" />
      <div aria-hidden="true" className="vertical-rule absolute top-[-30px] left-[calc(50%+580px)] hidden h-[944px] xl:block" />
      <div aria-hidden="true" className="vertical-rule absolute -top-[35px] right-gutter h-[642px] md:hidden" />
      <Container className="relative pt-20 pb-20 max-md:pt-[145px]! sm:pt-80">
        <div className="max-w-[33.75rem]">
          <SectionHeading id="manifesto" label={manifesto.label} title={manifesto.title} />
          <div className="mt-8 flex flex-col gap-3">
            {manifesto.text.map((p) => (
              <p key={p} className="type-body text-text-secondary">
                {p}
              </p>
            ))}
          </div>
          <Cta href={manifesto.action.href} variant="secondary" className="mt-6">
            {manifesto.action.label}
          </Cta>
        </div>
      </Container>
    </section>
  );
}
