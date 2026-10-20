import { useEffect, useRef, useState } from "react";
import Link, { sitePath } from "@/components/Link";
import { ChevronRightIcon } from "@/components/icons";
import { PdfLink, StoryHead } from "@/components/sections/Possibility";
import { registerHref, type PossibilityStory } from "@/data/possibility";
import { cn } from "@/utils/cn";

/* "system-uicons:expand": an outline, no fill (#18). */
function ExpandIcon() {
  return (
    <svg
      viewBox="0 0 21 21"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-[15px]"
    >
      <path d="m16.5 8.5v-4h-4m4 0-6 6m-2 2-6 6m0-4v4h4" />
    </svg>
  );
}

/*
 * "Diagram viewer" (Components 7647:6072…): the diagram fitted to its 576x482 well; the
 * expand control opens it full height in a dialog (State=Open). Trim marks at the top
 * right and bottom left, and the figure label under it.
 */
function DiagramViewer({ index, title, label }: { index: number; title: string; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const src = sitePath(`/images/inside-swarm/diagram-${String(index + 1).padStart(2, "0")}.webp`);
  const alt = `Architecture diagram: ${title}`;
  useEffect(() => {
    const d = dialog.current;
    const close = (event: MouseEvent) => event.target === d && d?.close();
    d?.addEventListener("click", close);
    return () => d?.removeEventListener("click", close);
  }, []);
  return (
    <figure className="flex flex-col gap-2 pb-2 lg:w-[576px] lg:shrink-0">
      <div className="trim-marks group relative h-[482px] bg-bg-surface [--mark:var(--color-light-edge)] transition-colors hover:bg-bg-surface-hover">
        <div className="absolute inset-6 flex justify-center">
          <img src={src} alt={alt} loading="lazy" className="h-full w-auto object-contain" />
        </div>
        <button
          type="button"
          onClick={() => dialog.current?.showModal()}
          aria-label="Open the diagram"
          className="absolute top-3 right-3 grid size-[31px] cursor-pointer place-items-center border border-text-primary/40 text-text-primary outline-none hover:border-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
        >
          <ExpandIcon />
        </button>
      </div>
      <figcaption className="pl-2.5 font-mono text-[0.5rem] leading-3 whitespace-pre text-text-muted">{label}</figcaption>
      <dialog
        ref={dialog}
        aria-label={alt}
        className="m-auto max-h-[92vh] max-w-[92vw] overflow-auto border border-line-default bg-bg-surface p-6 backdrop:bg-bg-page/80"
      >
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="type-label sticky top-0 ml-auto block cursor-pointer bg-bg-surface pb-3 text-text-secondary hover:text-text-primary"
        >
          Close
        </button>
        <div className="flex justify-center">
          <img src={src} alt={alt} className="h-auto" />
        </div>
      </dialog>
    </figure>
  );
}

/* Vision's figure ("Graphic — vision", 576x328): the export carries its trim marks, 27px and 18px outside. */
function VisionGraphic({ index, title, label }: { index: number; title: string; label: string }) {
  return (
    <figure className="flex flex-col gap-2 pb-2 lg:w-[576px] lg:shrink-0">
      <div className="relative aspect-[576/328]">
        <img
          src={sitePath(`/images/vision/story-${String(index + 1).padStart(2, "0")}.webp`)}
          alt={`Illustration: ${title}`}
          loading="lazy"
          className="absolute -top-[5.49%] -left-[4.69%] h-[110.98%] w-[109.38%] max-w-none"
        />
      </div>
      <figcaption className="pl-2.5 font-mono text-[0.5rem] leading-3 text-text-muted">{label}</figcaption>
    </figure>
  );
}

/*
 * A story card that leads with one reading (Components "Possibility carousel", Page=Inside
 * Swarm and Page=Vision, Collapsed and Expanded): the other readings as closed rows, the
 * lead reading open beside its figure. The text is clamped until "Continue reading". On
 * Inside Swarm the building blocks follow as chips ("Pill / Kind=Chip": 0.5 border, #19)
 * and the figure is the diagram viewer; on Vision it is the story's graphic.
 */
function LeadStory({ story, index, lead }: { story: PossibilityStory; index: number; lead: "Architecture" | "Vision" }) {
  const [open, setOpen] = useState(false);
  const closed = story.registers.filter((r) => r.label !== lead);
  const reading = lead === "Architecture" ? story.architecture : story.vision;
  return (
    <>
      <StoryHead story={story} twoLines />
      <ul className="mt-1 border-t border-line-default">
        {closed.map((row) => (
          <li key={row.label} className="border-b border-line-default">
            <Link
              href={registerHref(story, row.label)}
              className="group row-lit flex min-h-24 flex-col gap-2 pt-4 pr-4 pb-6 outline-none [--row-gap:0px] before:inset-x-0 after:inset-x-0 after:bottom-[-1px] focus-visible:outline-1 focus-visible:outline-text-primary md:flex-row md:items-center md:gap-10"
            >
              {/* "Register row" (7639:5029, #26): the title lights to text/primary with the rules.
                  Title and summary share a top line; the pair is centred in the row. */}
              <div className="flex flex-1 flex-col gap-2 md:mr-6 md:flex-row md:gap-10">
                <p className="type-label w-[140px] shrink-0 text-text-muted transition-colors group-hover:text-text-primary">
                  Read it as {row.label.toLowerCase()}
                </p>
                <p className="type-body-small flex-1 text-text-secondary">{row.text}</p>
              </div>
              <ChevronRightIcon strokeWidth={1} className="hidden size-4 shrink-0 self-center text-accent-default md:ml-auto md:block md:pl-0" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="pt-6 pb-6">
        <p className="type-label text-text-primary">{lead}</p>
        <div className="mt-5 flex flex-col gap-11 lg:flex-row">
          <div className="min-w-0 flex-1">
            <div className="relative">
              {/* "Clamp (12 lines)": 12 lines, paragraphs 16 apart; "Continue reading" sits in a
                  360-wide band at the bottom right that fades in over its first 28px. */}
              <div className={cn("type-body-small text-text-secondary", !open && "line-clamp-[12]")}>
                {reading.text.split("\n").map((paragraph, i) => (
                  <p key={i} className={i ? "mt-4" : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className={cn(
                  "type-body-small cursor-pointer text-left text-text-primary", // no hover state, on purpose (#26)
                  open ? "mt-3" : "absolute right-0 bottom-0 w-[360px] max-w-full bg-linear-to-r from-transparent via-bg-page via-8% to-bg-page pl-7",
                )}
              >
                {open ? "Show less" : "Continue reading"}
              </button>
            </div>
            {lead === "Architecture" && (
              <>
                <hr className="mt-4 w-[518px] max-w-full border-0 border-t-[0.5px] border-line-strong" />
                <ul className="mt-4 flex flex-wrap content-start gap-2 lg:min-h-[106px]" aria-label="Building blocks">
                  {story.architecture.chips.map((chip) => (
                    <li key={chip} className="type-caption border-[0.5px] border-line-strong px-3 py-1.5 text-text-muted">
                      {chip}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <PdfLink href={story.pdf} className="mt-4" />
          </div>
          {lead === "Architecture" ? (
            <DiagramViewer index={index} title={story.title} label={reading.figure} />
          ) : (
            <VisionGraphic index={index} title={story.title} label={reading.figure} />
          )}
        </div>
      </div>
    </>
  );
}

export function ArchitectureStory(props: { story: PossibilityStory; index: number }) {
  return <LeadStory {...props} lead="Architecture" />;
}

export function VisionStory(props: { story: PossibilityStory; index: number }) {
  return <LeadStory {...props} lead="Vision" />;
}
