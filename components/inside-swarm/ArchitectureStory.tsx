import { useEffect, useRef, useState } from "react";
import { sitePath } from "@/components/Link";
import { StoryHead } from "@/components/sections/Possibility";
import type { PossibilityStory } from "@/data/possibility";
import { cn } from "@/utils/cn";

/* "system-uicons:expand": an outline, no fill (#18). */
function ExpandIcon() {
  return (
    <svg viewBox="0 0 21 21" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[15px]">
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
    <figure className="flex flex-col gap-2 lg:w-[576px] lg:shrink-0">
      <div className="trim-marks group relative h-[482px] bg-bg-surface transition-colors hover:bg-bg-surface-hover">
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
      <dialog ref={dialog} aria-label={alt} className="m-auto max-h-[92vh] max-w-[92vw] overflow-auto border border-line-default bg-bg-surface p-6 backdrop:bg-bg-page/80">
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

/*
 * Inside Swarm's story card (Components "Possibility carousel" Page=Inside Swarm, Collapsed
 * and Expanded): the vision and development readings as closed rows, the architecture
 * reading open beside its diagram. The text is clamped to twelve lines until "Continue
 * reading"; the building blocks follow as chips ("Pill / Kind=Chip": 0.5 border, #19).
 */
export function ArchitectureStory({ story, index }: { story: PossibilityStory; index: number }) {
  const [open, setOpen] = useState(false);
  const closed = story.registers.filter((r) => r.label !== "Architecture");
  return (
    <>
      <StoryHead story={story} />
      <ul className="mt-1 border-t border-line-default">
        {closed.map((row) => (
          <li key={row.label} className="flex flex-col gap-2 border-b border-line-default pt-4 pb-6 md:flex-row">
            <p className="type-label w-[140px] shrink-0 text-text-muted">Read it as {row.label.toLowerCase()}</p>
            <p className="type-body-small max-w-[40.625rem] text-text-secondary">{row.text}</p>
          </li>
        ))}
      </ul>
      <div className="pt-6 pb-6">
        <p className="type-label text-text-primary">Architecture</p>
        <div className="mt-5 flex flex-col gap-11 lg:flex-row">
          <div className="min-w-0 flex-1">
            <div className="relative">
              <p className={cn("type-body-small text-text-secondary", !open && "line-clamp-[13]")}>{story.architecture.text}</p>
              <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className={cn(
                  "type-body-small cursor-pointer text-text-primary underline-offset-2 hover:underline",
                  open ? "mt-3" : "absolute right-0 bottom-0 bg-linear-to-r from-transparent via-bg-page via-8% to-bg-page pl-7",
                )}
              >
                {open ? "Show less" : "Continue reading"}
              </button>
            </div>
            <hr className="mt-4 w-[518px] max-w-full border-0 border-t-[0.5px] border-line-strong" />
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Building blocks">
              {story.architecture.chips.map((chip) => (
                <li key={chip} className="type-caption border-[0.5px] border-line-strong px-3 py-1.5 text-text-muted">
                  {chip}
                </li>
              ))}
            </ul>
          </div>
          <DiagramViewer index={index} title={story.title} label={story.architecture.figure} />
        </div>
      </div>
    </>
  );
}
