import { cn } from "@/utils/cn";

const band = { index: "art-dot-band-index", post: "art-dot-band-post", category: "art-dot-band-category" };

/*
 * A dot band (7595:787, 7595:1001, 7595:1206): a full-width image, 300 high, placed at a
 * section boundary. It punctuates; it never sits between paragraphs inside a section.
 */
export function DotBand({ art }: { art: keyof typeof band }) {
  return <div aria-hidden="true" className={cn("h-[300px] bg-bg-page bg-cover bg-center bg-no-repeat", band[art])} />;
}
