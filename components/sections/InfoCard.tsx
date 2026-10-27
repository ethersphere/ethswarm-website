import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/** A trim mark: a hairline off the card's corner, lit along its length. */
function Trim({ className, light }: { className: string; light: string }) {
  return (
    <span className={cn("absolute bg-line-default", className)}>
      <span className={cn("absolute inset-0", light)} />
    </span>
  );
}

/*
 * "Card / Information — surface and edge" (Figma 7560:791, 7535:669): the raised surface, lit along
 * its top and right edges, fading down its left, with a bottom line overhanging to the
 * left and four trim marks off two corners. At 390 (Inside Swarm 8034:6249) the marks are
 * shorter, holding their distance from the edges rather than scaling with the card. At 768
 * (Inside Swarm 8119:10662; Andrea, #66) only the lit edges and the top-right marks: no bottom line,
 * and no fade down the left (Andrea, #74: the one stray rule left on the card).
 */
export function InfoCard({ className, shadow, children }: { className?: string; shadow?: boolean; children: ReactNode }) {
  return (
    <div className={cn("info-card-surface relative", shadow && "info-card-shadow", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute top-0 right-0 h-px w-[82%] bg-linear-to-r from-line-default to-light-edge" />
        <span className="absolute top-[130px] bottom-[15px] left-0 w-px bg-linear-to-b from-line-default to-transparent md:max-lg:hidden" />
        <span className="absolute bottom-1 -left-5 h-px w-[65%] bg-linear-to-r from-transparent to-line-default max-md:bottom-0 max-md:-left-[13px] md:max-lg:hidden" />
        <span className="absolute top-0 right-0 bottom-[85px] w-px bg-linear-to-b from-light-edge to-line-default" />
        <Trim className="top-0 -right-[25px] h-[0.5px] w-3.5 max-md:-right-[13px] max-md:w-[11px]" light="bg-linear-to-r from-light-edge/60 to-light-edge" />
        <Trim className="-top-11 right-0 h-10 w-[0.7px] max-md:-top-[23px] max-md:h-[21px]" light="bg-linear-to-b from-light-edge/27 to-light-edge/90" />
        <Trim className="-bottom-[1.5px] -left-[18px] h-[0.5px] w-2.5 max-md:-left-[13px] md:max-lg:hidden" light="bg-linear-to-r from-transparent to-light-edge/25" />
        <Trim className="-bottom-[42px] left-0 h-8 w-[0.5px] max-md:-bottom-[22px] max-md:h-4 md:max-lg:hidden" light="bg-linear-to-b from-transparent to-light-edge/25" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
