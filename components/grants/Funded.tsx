import { useId } from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { alwaysNeeded, currentFocus } from "@/data/grants";
import { cn } from "@/utils/cn";

/* The five shade ovals (Figma 7558:2285–2289), placed as in the frame: centre, radii, turn. */
const SHADES = [
  { cx: 110.658, cy: 89.1988, rx: 211, ry: 170.5, turn: -74.5102 },
  { cx: 76.6306, cy: 457.832, rx: 95.9349, ry: 212.772, turn: -64.0632 },
  { cx: 222.865, cy: 438.354, rx: 89.4664, ry: 239.168, turn: -90.3892 },
  { cx: 361.601, cy: 485.547, rx: 82.9594, ry: 173.766, turn: 33.7989 },
  { cx: 616.281, cy: 656.107, rx: 244.33, ry: 262.079, turn: -47.6788 },
];

/*
 * The dot field in the section's lower left corner (7558:2284, 490x461) and the ovals
 * that thin it out toward the text. Both sit on the frame's left and bottom edges.
 */
function FundedArt() {
  const id = useId();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden text-bg-page lg:block">
      <div className="art-dots-funded absolute bottom-0 left-0 h-[461px] w-[490px] bg-cover" />
      <svg viewBox="0 0 1440 837" className="absolute bottom-0 left-0 h-[837px] w-[1440px] max-w-none">
        <defs>
          <radialGradient id={`${id}shade`}>
            <stop offset="0" stopColor="currentColor" />
            <stop offset="0.0576923" stopColor="currentColor" stopOpacity="0.956154" />
            <stop offset="0.129808" stopColor="currentColor" stopOpacity="0.901346" />
            <stop offset="0.192308" stopColor="currentColor" stopOpacity="0.853846" />
            <stop offset="0.432692" stopColor="currentColor" stopOpacity="0.8" />
            <stop offset="0.653846" stopColor="currentColor" stopOpacity="0.300464" />
            <stop offset="0.725962" stopColor="currentColor" stopOpacity="0.234921" />
            <stop offset="0.860577" stopColor="currentColor" stopOpacity="0.119521" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        {SHADES.map(({ turn, ...oval }) => (
          <ellipse key={turn} {...oval} transform={`rotate(${turn} ${oval.cx} ${oval.cy})`} fill={`url(#${id}shade)`} />
        ))}
      </svg>
    </div>
  );
}

/* `lead` is the space under the group label: the frame has 28px in the first group, 20px in the second
   (40 and 32 at 390, where the rows also run 12 further apart, #56). */
function Group({ label, rows, lead }: { label: string; rows: { name: string; text: string }[]; lead: string }) {
  return (
    <div className="pb-2">
      <h3 className="type-label text-text-muted">{label}</h3>
      <dl className={cn("flex flex-col gap-4 max-md:gap-7", lead)}>
        {rows.map((row) => (
          <div key={row.name} className="grid gap-x-10 gap-y-1 sm:grid-cols-[300px_1fr]">
            <dt className="type-h3 text-text-primary">{row.name}</dt>
            <dd className="type-body-small pt-1 text-text-secondary">{row.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/*
 * "What gets funded" (Figma 7558:2282): the heading column stays in view beside the lists.
 * At 390 (#56) the closing footnote steps down to text/muted, below the summaries above it, and
 * the section opens on a full-bleed rule, as every section does there.
 */
export function Funded() {
  return (
    <section className="relative max-md:border-t max-md:border-line-read" aria-labelledby="what-gets-funded">
      <FundedArt />
      <Container className="relative flex flex-col gap-12 py-20 max-md:gap-8 lg:flex-row lg:items-start lg:gap-20">
        <div className="lg:sticky lg:top-20 lg:w-[340px] lg:shrink-0">
          <SectionHeading id="what-gets-funded" label="What gets funded" title="Where the work is" />
          <p className="type-body mt-9 text-text-secondary">
            The Foundation funds work across the full range of what Swarm makes possible — infrastructure primitives other developers
            build on top of, and end-user applications that demonstrate what decentralized storage can do in practice. The use cases
            below show where real-world demand is concentrated. Some are current roadmap priorities; others are persistent gaps the
            ecosystem will always need filled.
          </p>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-12">
          <Group label="Current focus" rows={currentFocus} lead="mt-7 max-md:mt-10" />
          <Group label="Always needed" rows={alwaysNeeded} lead="mt-5 max-md:mt-8" />
          <p className="type-body-small max-w-[45rem] border-t border-line-strong pt-3 text-text-primary max-md:text-text-muted">
            This list is not exhaustive. If your project uses Swarm in a way that isn&apos;t represented here but addresses a real
            problem with a real implementation plan, it may still be a fit — make the case in the community first.
          </p>
        </div>
      </Container>
    </section>
  );
}
