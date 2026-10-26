import { useId, type ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { FadeStops, OvalStops } from "@/components/sections/shade";
import { cn } from "@/utils/cn";

/** The soft shade used on the blog mastheads ("shade 2"): its falloff from the centre out. */
const SHADE = (middle: number): [number, number][] => [
  [0, 1],
  [0.230769, 0.78],
  [0.528846, middle],
  [0.735577, 0.16],
  [0.95, 0.03],
  [1, 0],
];

/*
 * The shapes over each masthead's artwork, in the frame's own coordinates:
 * index (7595:724) a fade into the page; category (7595:1155) two tilted ovals and the
 * fade; post (7595:951) one oval behind the copy.
 */
function Shades({ art }: { art: "index" | "category" | "post" }) {
  const id = useId();
  const url = (name: string) => `url(#${id}${name})`;
  const height = art === "post" ? 592 : 810;
  return (
    <svg viewBox={`0 0 1440 ${height}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id={`${id}fade`} x1="0" y1="0" x2="0" y2="1">
          <FadeStops to="end" />
        </linearGradient>
        <radialGradient id={`${id}a`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="matrix(433.886 76.842 -222.097 149.087 0 0)">
          <OvalStops stops={SHADE(0.35)} />
        </radialGradient>
        <radialGradient id={`${id}b`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="matrix(408.799 113.837 -209.256 220.864 0 0)">
          <OvalStops stops={SHADE(0.35)} />
        </radialGradient>
        <radialGradient id={`${id}post`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="matrix(410.513 123.1 -210.133 238.836 0 0)">
          <OvalStops stops={SHADE(0.8)} />
        </radialGradient>
      </defs>
      {art === "category" && (
        <>
          <g transform="translate(584.857 844.548) rotate(-34.53)">
            <ellipse rx="487.776" ry="167.604" fill={url("a")} fillOpacity="0.57" />
          </g>
          <g transform="translate(1300.357 844.082) rotate(-34.53)">
            <ellipse rx="459.573" ry="248.296" fill={url("b")} fillOpacity="0.57" />
          </g>
        </>
      )}
      {art === "post" && (
        <g transform="translate(443.5 379.5)">
          <ellipse rx="461.5" ry="268.5" fill={url("post")} />
        </g>
      )}
      {art !== "post" && <rect y="570" width="1440" height="240" fill={url("fade")} />}
    </svg>
  );
}

const artwork = { index: "art-blog-masthead", category: "art-blog-masthead-category", post: "art-blog-masthead-post" };

/*
 * "Section / Masthead" of the three blog views. Index and category carry artwork and
 * stand 810 high; the post carries the dot field and is as tall as its copy needs. All
 * three start their copy at the 240 line, like every other hero (Andrea, #15: the 346 in
 * the index and category frames was a mistake, fixed 13 Oct).
 *
 * At 390 (BLOG FRONT 8087:10302, POST 8090:10357, CATEGORY 8090:10412; #52) all three are banded
 * like the other narrow heroes: their own crop of the artwork, 428 from the top under the nav,
 * its fade closing on the band's foot, the copy on page black 40 below it and the section 56
 * under the copy. No shade behind the copy, and no full-screen height.
 *
 * At 768 (8130:5426, 5700, 5910; Andrea, #74) all three follow the tablet hero: 844 tall, the copy from
 * 480, over each frame's own crop (the post's dot field flipped, like the index). No ovals; the fade
 * runs from the copy's top to the foot, so it grows with a longer post title, and the index and category
 * keep a 120 fade under the nav.
 */
const narrowArt = { index: "art-blog-top-390", category: "art-blog-category-top-390", post: "art-blog-post-top-390" };

export function Masthead({ art, children }: { art: "index" | "category" | "post"; children: ReactNode }) {
  const post = art === "post";
  return (
    <section data-hero className={cn("relative overflow-hidden bg-bg-page", art !== "post" && "lg:min-h-[810px]")}>
      {art === "index" && (
        // The frame's placement (Andrea, #15, 25 Oct): the artwork 1649 x 941, at x 0, y -130 of the 1440
        // band, so the strands stay clear of the copy. From 1024 to 1440 cropped on the right; wider, it
        // keeps its place against the copy (on a 1440 band at the centre), its left edge fading in and its right reaching the screen's edge. Below
        // 1024 the hero fills the screen, so the artwork covers it as before.
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden text-bg-page max-lg:hidden">
          <div className={cn("absolute -top-[130px] left-[max(0px,calc(50%-45rem))] aspect-[1649/941] w-[max(1649px,calc(50%+45rem))] bg-size-[100%_100%] bg-no-repeat min-[90.0625rem]:[mask-image:linear-gradient(90deg,transparent,black_7.5rem)]", artwork.index)} />
          <Shades art={art} />
        </div>
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:max-lg:block">
        <div className={cn("absolute inset-x-0 top-0 h-[52.75rem] bg-cover bg-top bg-no-repeat", `${artwork[art]}-768`)} />
        {!post && <div className="masthead-top-fade-768 absolute inset-x-0 top-0 h-30" />}
        <div className="masthead-fade-768 absolute inset-x-0 top-[30rem] bottom-0" />
      </div>
      <div aria-hidden="true" className={cn("pointer-events-none absolute inset-x-0 top-0 overflow-hidden text-bg-page max-md:hidden md:max-lg:hidden", post ? "h-[592px]" : "h-full min-h-[810px]", art === "index" && "lg:hidden")}>
        <div className={cn("absolute inset-0 bg-cover bg-no-repeat", post ? "bg-left-top" : "bg-center", artwork[art])} />
        <Shades art={art} />
      </div>
      <div aria-hidden="true" className={cn("h-[min(calc(100vw*428/390),29.5rem)] bg-cover bg-top bg-no-repeat md:hidden", narrowArt[art])} />
      <Container className="relative pt-24 pb-20 max-md:pt-10! max-md:pb-14! sm:pt-60">{children}</Container>
    </section>
  );
}
