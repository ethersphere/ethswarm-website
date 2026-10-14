import { cn } from "@/utils/cn";

/*
 * An animation slot (580x300, bg/read). The animations are being made (#18): the slot
 * stays empty and says, to screen readers only, what belongs in it. `lit` is the "Media
 * well" of "How data moves" (a border lit toward the right); Privacy uses a plain border.
 */
export function MediaSlot({ media, lit }: { media: string; lit?: boolean }) {
  return (
    <div role="img" aria-label={`Animation to come: ${media}`} className={cn("aspect-[580/300] w-full max-w-[36.25rem] border bg-bg-read", lit ? "lit-border p-2" : "border-line-default")}>
      {lit && <div className="size-full bg-bg-read" />}
    </div>
  );
}
