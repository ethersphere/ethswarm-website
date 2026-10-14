import { cn } from "@/utils/cn";

/*
 * An empty media slot. Inside Swarm: an animation slot (580x300, bg/read). Vision
 * (`surface`): a graphic, GIF or video slot on bg/surface with a lit border, sized by its row. The animations are being made (#18): the slot
 * stays empty and says, to screen readers only, what belongs in it. `lit` is the "Media
 * well" of "How data moves" (a border lit toward the right); Privacy uses a plain border.
 */
export function MediaSlot({ media, lit, surface, className }: { media: string; lit?: boolean; surface?: boolean; className?: string }) {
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
