import { sitePath } from "@/components/Link";
import { cn } from "@/utils/cn";

/*
 * A media slot. Inside Swarm: an animation slot (580x300, bg/read). Vision
 * (`surface`): a graphic, GIF or video slot on bg/surface with a lit border, sized by its row. `lit` is the "Media
 * well" of "How data moves" (a border lit toward the right); Privacy uses a plain border.
 *
 * With an `animation` (a file in public/animations/, drawn at 600x310 on black), the slot
 * shows it in a frame at the animation's own ratio. In the lit well that is a 564 × 291 hole
 * inside the 8px inset: the well takes the animation's ratio, not the other way round
 * (Andrea, #29). Without one the slot stays empty and says, to screen readers only, what belongs in it.
 */
// The animations with a portrait layout (360 × 640, `tall: true` in their file), drawn when their
// column is narrower than 480px: the frame takes that ratio too, or the picture and its play
// control fall outside it.
const PORTRAIT = new Set(["act", "bandwidth-incentives", "e2ee", "erasure-coding", "feeds", "retrieval", "routing", "storage-incentives", "sync"]);

export function MediaSlot({ media, animation, lit, surface, className }: { media: string; animation?: string; lit?: boolean; surface?: boolean; className?: string }) {
  // The border is a layer over the frame: the frame's height falls on a fraction of a
  // pixel and would otherwise paint over the bottom edge.
  if (animation)
    return (
      <div className={cn("@container relative w-full max-w-[36.25rem]", lit ? "p-2" : "p-px", className)}>
        <iframe
          src={sitePath(`/animations/${animation}.html`)}
          title={`Animation: ${media}`}
          loading="lazy"
          scrolling="no"
          className={cn("block aspect-[600/310] w-full bg-bg-page", PORTRAIT.has(animation) && "@max-[30rem]:aspect-[360/640]")}
        />
        <span aria-hidden="true" className={cn("pointer-events-none absolute inset-0 border", lit ? "lit-border" : "border-line-default")} />
      </div>
    );
  return (
    <div
      role="img"
      aria-label={`To come: ${media}`}
      className={cn("w-full border", surface ? "lit-border bg-bg-surface" : "aspect-[580/300] max-w-[36.25rem] bg-bg-read", lit ? "lit-border p-2" : !surface && "border-line-default", className)}
    >
      {lit && <div className="size-full bg-bg-read" />}
    </div>
  );
}
