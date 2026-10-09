import { useId } from "react";
import { Cta } from "@/components/Cta";
import { Container } from "@/components/layout/Container";
import { DISCORD_INVITE } from "@/data/grants";

/* A soft fade, as Figma draws it: eleven stops easing between clear and solid. */
const EASE = [0, 0.028, 0.104, 0.216, 0.352, 0.5, 0.648, 0.784, 0.896, 0.972, 1];

/*
 * The hero artwork (Figma 7558:2098) with the soft dark shapes that sit on top of it
 * (7558:2100–2103): a fade under the menu, a fade into the page at the bottom, and two
 * ovals behind the text. They are separate shapes, not part of the image, and tuned to
 * this artwork: revisit them if it is replaced. Image and shapes fill the hero the same
 * way (cover / slice), so they stay together at any width.
 */
function HeroArt() {
  const id = useId();
  const url = (name: string) => `url(#${id}${name})`;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-bg-page">
      <div className="art-grants-hero absolute inset-0 bg-cover bg-center bg-no-repeat" />
      <svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
            {EASE.map((clear, i) => (
              <stop key={i} offset={i / 10} stopColor="currentColor" stopOpacity={1 - clear} />
            ))}
          </linearGradient>
          <linearGradient id={`${id}bottom`} x1="0" y1="0" x2="0" y2="1">
            {EASE.map((solid, i) => (
              <stop key={i} offset={i / 10} stopColor="currentColor" stopOpacity={solid} />
            ))}
          </linearGradient>
          <radialGradient id={`${id}text`}>
            <stop offset="0" stopColor="currentColor" />
            <stop offset="0.606635" stopColor="currentColor" stopOpacity="0.939" />
            <stop offset="0.676053" stopColor="currentColor" stopOpacity="0.7" />
            <stop offset="0.74547" stopColor="currentColor" stopOpacity="0.5" />
            <stop offset="0.814887" stopColor="currentColor" stopOpacity="0.2" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}spot`}>
            <stop offset="0" stopColor="currentColor" />
            <stop offset="0.537218" stopColor="currentColor" />
            <stop offset="0.606635" stopColor="currentColor" stopOpacity="0.939" />
            <stop offset="0.676053" stopColor="currentColor" stopOpacity="0.784" />
            <stop offset="0.74547" stopColor="currentColor" stopOpacity="0.575" />
            <stop offset="0.814887" stopColor="currentColor" stopOpacity="0.352" />
            <stop offset="0.884305" stopColor="currentColor" stopOpacity="0.156" />
            <stop offset="0.953722" stopColor="currentColor" stopOpacity="0.028" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="180" fill={url("top")} fillOpacity="0.5" />
        <rect y="570" width="1440" height="240" fill={url("bottom")} />
        <ellipse cx="356.5" cy="503.5" rx="506.5" ry="250.5" fill={url("text")} />
        <ellipse cx="710" cy="534" rx="133" ry="116" fill={url("spot")} fillOpacity="0.3" />
      </svg>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-[810px]">
      <HeroArt />
      <Container className="relative pt-24 pb-20 sm:pt-60">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-text-label">Swarm Grants</p>
          <h1 className="type-h1 mt-2 text-text-primary">Build something real — we’ll back it</h1>
          <p className="type-body mt-8 text-text-secondary">
            The Swarm Foundation funds work that advances what&apos;s possible on the network. Useful products, essential primitives,
            infrastructure other builders depend on. The bar is substance — a clear idea, a defined scope, and evidence you
            understand the ecosystem you&apos;re building in.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Cta href={DISCORD_INVITE}>Pitch your idea on Discord</Cta>
            <Cta href="/collaborations" variant="secondary">
              See who’s building
            </Cta>
          </div>
        </div>
      </Container>
      <div aria-hidden="true" className="horizon-rule absolute inset-x-0 bottom-0" />
    </section>
  );
}
