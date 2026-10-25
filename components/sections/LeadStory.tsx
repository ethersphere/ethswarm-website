import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link, { sitePath } from "@/components/Link";
import { PdfLink, RowChevron, StoryHead } from "@/components/sections/Possibility";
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

/* The two diagram sets: Inside Swarm's (576x482 well) and Developer Hub's ("Diagram viewer /
   NN development": a 466 well, the diagram fitted into 402 by 390 at its centre). */
const diagrams = {
  Architecture: { folder: "inside-swarm", alt: "Architecture diagram", well: "h-[482px]", height: 482, fit: { x: 24, y: 24, w: 528, h: 434 } },
  Development: { folder: "developer-hub", alt: "Development diagram", well: "h-[466px]", height: 466, fit: { x: 87, y: 38, w: 402, h: 390 } },
};

/* The diagram well's height at 390 ("Diagram preview"): 342 x 220 on Inside Swarm (8034:6720), 342 x 200 on Developer Hub (8079:8777). */
const NARROW_WELLS: Partial<Record<keyof typeof diagrams, number>> = { Development: 200 };
const NARROW_WELL_DEFAULT = 220;
/* At 768 the well is 328 wide beside the text: 378 tall for architecture, 234 for development (8119:10662, 8119:10996). */
const TABLET_WELLS: Record<keyof typeof diagrams, number> = { Architecture: 378, Development: 234 };
const NARROW_DIAGRAM = 408;

/* The prototype's Smart Animate between Collapsed and Expanded: 0.6s, ease in and out. */
const MORPH = "600ms cubic-bezier(0.42, 0, 0.58, 1)";
const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Box = { x: number; y: number; w: number; h: number };

/*
 * "Diagram viewer" (Components 7647:6072…): the diagram fitted to its well (State=Fit). When
 * the reading is opened ("Continue reading") the carousel shows State=Open: the diagram at
 * the well's width less 16 a side. Andrea's frames size each story by hand and crop what
 * overflows; here one rule holds for every story, and a diagram taller than the well scrolls
 * inside it, starting at its middle as the frames show it (Gasper, 21 Oct). The two states
 * morph into each other as the prototype's Smart Animate does (0.6s). The expand control
 * opens it full height in a dialog. The bottom-left trim marks (.diagram-marks; the frame's
 * top-right pair lies outside the clipped row and never shows), and the figure label.
 */
function DiagramViewer({ index, title, label, kind, open }: { index: number; title: string; label: string; kind: keyof typeof diagrams; open: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const well = useRef<HTMLDivElement>(null);
  // The well's width: 576 at desktop; at 390 the column's, 220 tall, the diagram fitted 16 inside it.
  const [width, setWidth] = useState(576);
  useEffect(() => {
    const el = well.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth || 576));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const narrow = width < 576;
  const [tablet, setTablet] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(48rem <= width < 64rem)");
    const update = () => setTablet(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const NARROW_WELL = tablet ? TABLET_WELLS[kind] : (NARROW_WELLS[kind] ?? NARROW_WELL_DEFAULT);
  const base = diagrams[kind];
  const set = narrow ? { ...base, height: NARROW_WELL, fit: { x: 16, y: 16, w: width - 32, h: NARROW_WELL - 32 } } : base;
  // The picture's own size, once loaded; until then it sits contained in its fit box.
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const picture = useRef<HTMLImageElement>(null);
  const measure = () => {
    const i = picture.current;
    if (i?.complete && i.naturalWidth) setSize({ w: i.naturalWidth, h: i.naturalHeight });
  };
  // A cached picture can finish loading before React listens for it: read it on mount too.
  useEffect(measure, []);
  // Scroll mode: an opened diagram taller than the well, after it has finished growing.
  const [scroll, setScroll] = useState(false);
  const [animate, setAnimate] = useState(true);
  // Closing from scroll mode: where the scrolled picture stood, held for one frame.
  const [hold, setHold] = useState<number | null>(null);

  // At 390 the preview is the diagram drawn 408 tall (or the well's width, whichever is smaller),
  // centred, from the top of a tall one; the well crops the rest (Inside Swarm 8034:6720).
  const fit: Box | null = size && (narrow ? (() => {
    const k = Math.min((width - 32) / size.w, NARROW_DIAGRAM / size.h);
    const w = size.w * k, h = size.h * k;
    return { x: (width - w) / 2, y: h > NARROW_WELL ? -2 : (NARROW_WELL - h) / 2, w, h };
  })() : (() => {
    const k = Math.min(set.fit.w / size.w, set.fit.h / size.h);
    const w = size.w * k, h = size.h * k;
    return { x: set.fit.x + (set.fit.w - w) / 2, y: set.fit.y + (set.fit.h - h) / 2, w, h };
  })());
  const wide: Box | null = size && (() => {
    const w = width - 32, h = (w * size.h) / size.w;
    return { x: 16, y: (set.height - h) / 2, w, h };
  })();
  const tall = !!wide && wide.h > set.height;

  // Opening: grow, then (if taller than the well) hand over to scrolling at the same picture.
  // Closing: put the scrolled picture back at the same place without animation, then shrink.
  useEffect(() => {
    if (!(open && tall && !scroll)) return;
    const t = setTimeout(() => {
      setAnimate(false);
      setScroll(true);
    }, reducedMotion() ? 0 : 600);
    return () => clearTimeout(t);
  }, [open, tall, scroll]);
  useLayoutEffect(() => {
    const p = pane.current;
    if (open || !scroll || !p) return;
    setHold(-p.scrollTop);
    p.scrollTop = 0;
    setAnimate(false);
    setScroll(false);
  }, [open, scroll]);
  // Only when scroll mode starts: from then on the reader scrolls.
  const overflow = wide ? wide.h - set.height : 0;
  useLayoutEffect(() => {
    const p = pane.current;
    if (scroll && p) p.scrollTop = overflow / 2;
  }, [scroll, overflow]);
  useLayoutEffect(() => {
    if (!animate)
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setAnimate(true);
          setHold(null);
        }),
      );
  }, [animate]);

  const box = hold !== null && wide ? { ...wide, y: hold } : open ? wide : fit;
  const style: React.CSSProperties | undefined = box
    ? {
        position: "absolute",
        left: box.x,
        top: scroll ? 0 : box.y,
        width: box.w,
        height: box.h,
        maxWidth: "none",
        transition: animate && !reducedMotion() ? `left ${MORPH}, top ${MORPH}, width ${MORPH}, height ${MORPH}` : "none",
      }
    : undefined;
  const src = sitePath(`/images/${set.folder}/diagram-${String(index + 1).padStart(2, "0")}.webp`);
  const alt = `${set.alt}: ${title}`;
  useEffect(() => {
    const d = dialog.current;
    const close = (event: MouseEvent) => event.target === d && d?.close();
    d?.addEventListener("click", close);
    return () => d?.removeEventListener("click", close);
  }, []);
  return (
    <figure className={cn("flex flex-col gap-2 pb-2 max-md:order-3 max-md:mt-6 md:max-lg:w-[328px] md:max-lg:shrink-0 lg:w-[576px] lg:shrink-0", kind === "Development" && "max-md:gap-[11px]")}>
      <div ref={well} style={narrow ? { height: NARROW_WELL } : undefined} className={cn("diagram-marks group relative bg-bg-surface transition-colors hover:bg-bg-surface-hover", set.well)}>
        <div ref={pane} className={cn("absolute inset-0", scroll ? "overflow-y-auto [scrollbar-width:thin]" : "overflow-hidden")}>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            ref={picture}
            onLoad={measure}
            // Before it has loaded: contained in the fit box, so it never follows the column's height.
            style={style ?? { position: "absolute", left: set.fit.x, top: set.fit.y, width: set.fit.w, height: set.fit.h, objectFit: "contain" }}
          />
        </div>
        <button
          type="button"
          onClick={() => dialog.current?.showModal()}
          aria-label="Open the diagram"
          className="absolute top-3 right-3 grid size-[31px] cursor-pointer place-items-center border border-text-primary/40 text-text-primary max-md:border-text-primary outline-none hover:border-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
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
/* At 768 (8113:5985) a 328 × 240 crop beside the text. */
function VisionGraphic({ index, title, label }: { index: number; title: string; label: string }) {
  return (
    <figure className="flex flex-col gap-2 pb-2 max-md:order-first max-md:mb-6 md:max-lg:w-[328px] md:max-lg:shrink-0 lg:w-[576px] lg:shrink-0">
      <div className="relative aspect-[576/328] md:max-lg:aspect-[328/240] md:max-lg:overflow-hidden">
        <img
          src={sitePath(`/images/vision/story-${String(index + 1).padStart(2, "0")}.webp`)}
          alt={`Illustration: ${title}`}
          loading="lazy"
          className="absolute -top-[5.49%] -left-[4.69%] h-[110.98%] w-[109.38%] max-w-none md:max-lg:inset-0 md:max-lg:size-full md:max-lg:object-cover"
        />
      </div>
      <figcaption className="pl-2.5 font-mono text-[0.5rem] leading-3 whitespace-pre text-text-muted">{label}</figcaption>
    </figure>
  );
}

/*
 * A story card that leads with one reading (Components "Possibility carousel", Page=Inside
 * Swarm, Vision and Developer Hub, Collapsed and Expanded): the other readings as closed
 * rows, the lead reading open beside its figure. The text is clamped until "Continue
 * reading". On Inside Swarm and Developer Hub the building blocks or tools follow as chips
 * ("Pill / Kind=Chip": 0.5 border, #19) and the figure is the diagram viewer; on Vision it
 * is the story's graphic.
 *
 * At 390 (Vision 8034:5811, Inside Swarm 8034:6720; Andrea, #48) the lead reading comes first,
 * its figure above its name and text, and the other readings follow it as muted rows (65%) with
 * their chevrons, a rule above each. A diagram's text is clamped to 11 lines there, 12 elsewhere.
 *
 * At 768 (Vision 8113:5985, #63; Inside Swarm 8119:10662 and Developer Hub 8119:10996, #66): the
 * other readings stay on top as the index, 32 under the head, each row hugging its copy (the label
 * in 144 at text/primary, the sentence in 500 at body size, the chevron in a 24 box at the top
 * right); the lead reading's text and its figure sit side by side, 328 each, 48 apart: Vision's
 * graphic (its text 9 lines), the diagram well 378 tall for architecture and 234 for development.
 */
function LeadStory({ story, index, lead }: { story: PossibilityStory; index: number; lead: "Architecture" | "Vision" | "Development" }) {
  const [open, setOpen] = useState(false);
  // The reading slides open and shut (0.6s, as the prototype): `clamped` keeps the 12-line
  // clamp on until the text has finished closing, and is lifted before it starts opening.
  const [clamped, setClamped] = useState(true);
  const textRef = useRef<HTMLDivElement>(null);
  const closedHeight = useRef(0);
  const opening = useRef(false);
  const slide = (from: number, to: number, done?: () => void) => {
    const el = textRef.current;
    if (!el || reducedMotion()) return done?.();
    el.style.height = `${from}px`;
    el.getBoundingClientRect();
    el.style.transition = `height ${MORPH}`;
    el.style.height = `${to}px`;
    const end = (event: TransitionEvent) => {
      if (event.propertyName !== "height") return;
      el.removeEventListener("transitionend", end);
      el.style.transition = "";
      el.style.height = "";
      done?.();
    };
    el.addEventListener("transitionend", end);
  };
  const toggle = () => {
    const el = textRef.current;
    if (!open) {
      closedHeight.current = el?.offsetHeight ?? 0;
      opening.current = true;
      setOpen(true);
      setClamped(false);
    } else {
      setOpen(false);
      slide(el?.offsetHeight ?? 0, closedHeight.current, () => setClamped(true));
    }
  };
  useLayoutEffect(() => {
    if (!opening.current || !textRef.current) return;
    opening.current = false;
    slide(closedHeight.current, textRef.current.scrollHeight);
  }, [clamped]);
  const closed = story.registers.filter((r) => r.label !== lead);
  const reading = lead === "Architecture" ? story.architecture : lead === "Development" ? story.development : story.vision;
  const chips = lead === "Vision" ? null : lead === "Architecture" ? { label: "Building blocks", items: story.architecture.chips } : { label: "Tools", items: story.development.chips };
  return (
    <div className="max-md:flex max-md:flex-col">
      <StoryHead story={story} twoLines />
      <ul className={cn("mt-1 border-t border-line-default max-md:order-3 max-md:mt-0 max-md:border-t-0", "md:max-lg:mt-8")}>
        {closed.map((row) => (
          <li key={row.label} className="border-b border-line-default max-md:border-t max-md:border-b-0">
            <Link
              href={registerHref(story, row.label)}
              className={cn(
                "group row-lit flex min-h-24 flex-col gap-2 pt-4 pr-4 pb-6 outline-none [--row-gap:0px] before:inset-x-0 after:inset-x-0 after:bottom-[-1px] focus-visible:outline-1 focus-visible:outline-text-primary max-md:grid max-md:min-h-0 max-md:grid-cols-[1fr_1.5rem] max-md:gap-0 max-md:py-4 max-md:pr-0 md:flex-row md:items-center md:gap-10",
                "md:max-lg:min-h-0 md:max-lg:items-start md:max-lg:gap-0 md:max-lg:py-4",
              )}
            >
              {/* "Register row" (7639:5029, #26): the title lights to text/primary with the rules.
                  Title and summary share a top line; the pair is centred in the row. */}
              <div className={cn("flex flex-1 flex-col gap-2 max-md:gap-2.5 max-md:opacity-65 md:mr-6 md:flex-row md:gap-10", "md:max-lg:mr-0 md:max-lg:flex-none md:max-lg:gap-5")}>
                <p className={cn("type-label w-[140px] shrink-0 text-text-muted transition-colors group-hover:text-text-primary max-md:w-auto", "md:max-lg:w-[144px] md:max-lg:text-text-primary")}>
                  Read it as {row.label.toLowerCase()}
                </p>
                <p className={cn("type-body-small flex-1 text-text-secondary", "md:max-lg:type-body md:max-lg:w-[31.25rem] md:max-lg:flex-none")}>{row.text}</p>
              </div>
              <RowChevron center className={cn("max-md:opacity-65 md:ml-auto", "md:max-lg:size-6 md:max-lg:items-center md:max-lg:self-start")} />
            </Link>
          </li>
        ))}
      </ul>
      <div className="pt-6 pb-6 max-md:order-2 max-md:mt-1 max-md:flex max-md:flex-col">
        <p className={cn("type-label text-text-primary", lead !== "Vision" && "max-md:order-1")}>{lead}</p>
        <div className={cn("mt-5 flex flex-col gap-11 max-md:contents lg:flex-row", "md:max-lg:flex-row md:max-lg:gap-12")}>
          {/* At 390 a diagram follows the text (Inside Swarm 8034:6720), the graphic leads it (Vision). */}
          <div className={cn("min-w-0 flex-1", lead === "Vision" ? "max-md:mt-6" : "max-md:contents")}>
            {/* Developer Hub at 390 ("Clamp (12 lines)", 8079:8777): the text clipped at 259, under its last
                whole line, and "Continue reading" on the box's foot at 264 of 288. */}
            <div className={cn("relative", lead !== "Vision" && "max-md:order-2 max-md:mt-5", clamped && lead === "Development" && "max-md:pb-[29px]")}>
              {/* "Clamp (12 lines)": 12 lines, paragraphs 16 apart; "Continue reading" sits in a
                  360-wide band at the bottom right that fades in over its first 28px. */}
              <div ref={textRef} className={cn("type-body-small overflow-hidden text-text-secondary", clamped && "line-clamp-[12]", clamped && lead !== "Vision" && "max-md:line-clamp-[11]", clamped && lead === "Vision" && "md:max-lg:line-clamp-[9]", clamped && lead === "Development" && "max-md:line-clamp-none max-md:h-[259px] max-md:overflow-hidden")}>
                {reading.text.split("\n").map((paragraph, i) => (
                  <p key={i} className={i ? "mt-4" : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <button
                type="button"
                onClick={toggle}
                aria-expanded={open}
                className={cn(
                  "type-body-small cursor-pointer text-left text-text-primary underline", // underlined in all three frames; no hover state, on purpose (#26)
                  open ? "mt-3" : cn("absolute right-0 bottom-0 w-[360px] max-w-full bg-linear-to-r from-transparent via-bg-page via-8% to-bg-page pl-7 max-md:left-0 max-md:w-full max-md:bg-none max-md:bg-bg-page max-md:pl-0", "md:max-lg:pl-[5.8125rem]"),
                )}
              >
                {open ? "Show less" : "Continue reading"}
              </button>
            </div>
            {chips && (
              <>
                <hr className="hairline-t mt-4 h-px w-[518px] max-w-full border-0 max-md:hidden" />
                {/* Inside Swarm's chips sit at the top of their 106 row; Developer Hub's "Tool row" centres them. */}
                <ul className={cn("mt-4 flex flex-wrap gap-2 max-md:order-4 max-md:min-h-[106px] max-md:content-start max-md:gap-3 lg:min-h-[106px]", lead === "Development" ? "content-center max-md:mt-6" : "content-start")} aria-label={chips.label}>
                  {chips.items.map((chip) => (
                    <li key={chip} className="type-caption hairline px-3 py-1.5 text-text-muted max-md:px-2 max-md:py-[4.5px]">
                      {chip}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <PdfLink href={story.pdf} className="mt-4 max-md:order-5" />
          </div>
          {lead !== "Vision" ? (
            <DiagramViewer index={index} title={story.title} label={reading.figure} kind={lead} open={open} />
          ) : (
            <VisionGraphic index={index} title={story.title} label={reading.figure} />
          )}
        </div>
      </div>
    </div>
  );
}

export function ArchitectureStory(props: { story: PossibilityStory; index: number }) {
  return <LeadStory {...props} lead="Architecture" />;
}

export function VisionStory(props: { story: PossibilityStory; index: number }) {
  return <LeadStory {...props} lead="Vision" />;
}

export function DevelopmentStory(props: { story: PossibilityStory; index: number }) {
  return <LeadStory {...props} lead="Development" />;
}
