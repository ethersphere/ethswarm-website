import { Fragment, useId } from "react";
import { Cta } from "@/components/Cta";
import { Container } from "@/components/layout/Container";
import { FadeStops, OvalStops, SPOT } from "@/components/sections/shade";
import { figures } from "@/data/collaborations";
import { DISCORD_INVITE } from "@/data/grants";
import { cn } from "@/utils/cn";

/*
 * The hero artwork (Figma 7523:2790, 740px of the 810 hero) with the soft dark shapes
 * that sit on top of it (7523:2792–2796): a fade under the menu, a fade into the page,
 * an oval behind the text and two behind the figures. They are separate shapes, not
 * part of the image, and tuned to this artwork: revisit them if it is replaced.
 */
function HeroArt() {
  const id = useId();
  const url = (name: string) => `url(#${id}${name})`;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-bg-page max-md:hidden">
      <div className="art-collaborations-hero absolute inset-0 bg-cover bg-center bg-no-repeat" />
      <svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full md:max-lg:hidden">
        <defs>
          <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
            <FadeStops to="start" />
          </linearGradient>
          <linearGradient id={`${id}bottom`} x1="0" y1="0" x2="0" y2="1">
            <FadeStops to="end" />
          </linearGradient>
          <radialGradient id={`${id}text`}>
            <OvalStops stops={SPOT} />
          </radialGradient>
          <radialGradient id={`${id}soft`}>
            <OvalStops stops={[[0, 1], [0.3, 1], [0.412, 0.94], [0.51, 0.78], [0.622, 0.57], [0.72, 0.35], [0.825, 0.16], [0.93, 0.03], [1, 0]]} />
          </radialGradient>
          <radialGradient id={`${id}figures`}>
            <OvalStops stops={[[0, 1], [0.4, 1], [0.496, 0.94], [0.58, 0.78], [0.676, 0.57], [0.76, 0.35], [0.85, 0.16], [0.94, 0.03], [1, 0]]} />
          </radialGradient>
        </defs>
        <rect width="1440" height="180" fill={url("top")} fillOpacity="0.5" />
        <rect y="520" width="1440" height="220" fill={url("bottom")} />
        <ellipse cx="374.5" cy="520" rx="414.5" ry="380" fill={url("text")} fillOpacity="0.3" />
        <ellipse cx="406.914" cy="556.421" rx="371.5" ry="192" transform="rotate(-14 406.914 556.421)" fill={url("soft")} fillOpacity="0.36" />
        <ellipse cx="378.05" cy="669" rx="349.13" ry="113.357" transform="rotate(-5.1 378.05 669)" fill={url("figures")} />
      </svg>
    </div>
  );
}

/* At 390 each figure keeps its column's width in the frame (8079:8090), so the rules fall where drawn. */
const NARROW_WIDTH = ["max-md:w-[66px]", "max-md:w-[81px]", "max-md:w-[120px]"];

/*
 * Hero (Figma 7523:2798).
 *
 * At 390 (8079:8090, #49) banded like the other narrow heroes: the artwork across the top
 * (exported with its fades), the copy from 468. The headline, then the three figures side by
 * side, each above its label (stacked they pushed out of the hero), then 64 lower the summary
 * and the action across the column.
 *
 * At 768 (8136:7316, Andrea #74) the figures run across the column, 48 under the copy, each label in
 * 108 beside its number, so the three sit on one row.
 */
export function Hero() {
  return (
    <section data-hero className="relative min-h-[810px] [--hero-shade:0rem] max-md:min-h-0">
      <HeroArt />
      <div aria-hidden="true" className="art-collab-top-390 h-[min(calc(100vw*428/390),29.5rem)] bg-cover bg-top bg-no-repeat md:hidden" />
      <Container className="relative pt-24 pb-20 max-md:flex max-md:flex-col max-md:pt-10! max-md:pb-[5.3125rem]! sm:pt-60">
        <div className="max-w-[29.5rem] max-md:contents">
          <p className="type-label text-text-label">Collaborations</p>
          <h1 className="type-h1 mt-2 text-text-primary lg:whitespace-nowrap">Built with, not just built on</h1>
          <p className="type-body mt-8 text-text-secondary max-lg:hidden">
            Swarm&apos;s ecosystem is shaped by the teams using it — grantees experimenting at the edges, fellows building the middleware
            layer, researchers mapping the economics, independent developers pushing alternative clients. This is what the network
            looks like in practice.
          </p>
          {/* From the tablet breakpoint down, a shorter summary (#53). */}
          <p data-pagefind-ignore className="type-body mt-8 text-text-secondary max-md:order-1 max-md:mt-16 lg:hidden">
            Swarm&apos;s ecosystem is shaped by the teams using it. This is what the network looks like in practice.
          </p>
          <div className="mt-8 max-md:order-1 max-md:grid">
            <Cta href={DISCORD_INVITE}>Pitch your idea</Cta>
          </div>
        </div>
        {/* The figures sit 649px below the menu whatever the length of the copy (Andrea's
            note on the frame): placed from the hero's top edge on desktop, not from the text. */}
        <dl className="mt-12 flex flex-wrap items-center gap-x-1 gap-y-4 max-md:mt-3 max-md:flex-nowrap max-md:items-stretch max-md:gap-x-[17.5px] lg:absolute lg:top-[645px] lg:mt-0">
          {figures.map((figure, i) => (
            <Fragment key={figure.label}>
              {i > 0 && <span aria-hidden="true" className="h-9 w-px bg-line-strong max-md:h-auto" />}
              <div className={cn("flex flex-row-reverse items-center gap-2 px-4 max-md:flex-col-reverse max-md:items-start max-md:px-0", NARROW_WIDTH[i])}>
                <dt className="type-caption w-min text-text-secondary md:max-lg:w-[6.75rem]">{figure.label}</dt>
                <dd className="type-h2 text-text-primary">{figure.value}</dd>
              </div>
            </Fragment>
          ))}
        </dl>
      </Container>
      <div aria-hidden="true" className="horizon-rule absolute inset-x-0 bottom-0" />
    </section>
  );
}
