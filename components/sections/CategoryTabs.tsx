import { Fragment, useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

/*
 * A row of "Category tab"s (Figma 7639:4996) between two tapering rules: each label has a
 * 72px rule after it, plain at rest, lit on hover, and lit with a dot at its end when
 * active; the lit rule fills up to the dot, so the dot ends inside the tab (#26). A 40px
 * hit area round each tab, cancelled by margins. Used for the step index on Inside Swarm and the Swarm news filter.
 *
 * At 390 the row is one line that scrolls sideways under a soft right fade (Andrea, #48):
 * - `narrow="slider"` (Swarm news, Landing 8034:5601): the rules shortened to 22, the row
 *   running to the screen's edge, room after the last tab to scroll it clear of the fade. At 768
 *   (Landing 8113:5419; Andrea, #63) the rules come down to 44 and the band to 12 above and below.
 * - `narrow="steps"` (How data moves, Inside Swarm 8034:6543; the Collaborations chooser's
 *   pattern): no rules, the steps separated by a middle dot, a 70 fade and a chevron at the
 *   row's end that moves to the next step, and 70 of room after the last step.
 * `quiet`: Developer Hub's row at 390 (8079:8777): the tabs not chosen in regular weight and a
 * 39 fade before the chevron; Inside Swarm's steps keep medium and the 70 fade, as drawn.
 */
export function CategoryTabs({
  tabs,
  current,
  onSelect,
  label,
  panel,
  narrow,
  quiet = false,
  className,
}: {
  tabs: string[];
  current: number;
  onSelect: (i: number) => void;
  label: string;
  panel: string;
  narrow?: "slider" | "steps";
  quiet?: boolean;
  className?: string;
}) {
  const strip = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const steps = narrow === "steps";

  // Keep the current tab in view inside a scrolling row (not the page), once the reader has
  // chosen one: on arrival the row starts at its first tab, as drawn.
  const chosen = useRef(false);
  useEffect(() => {
    if (!chosen.current) {
      chosen.current = true;
      return;
    }
    const view = strip.current;
    const tab = buttons.current[current];
    if (!narrow || !view || !tab || view.scrollWidth <= view.clientWidth) return;
    const left = tab.offsetLeft - view.offsetLeft;
    if (left < view.scrollLeft || left + tab.offsetWidth > view.scrollLeft + view.clientWidth - 70) view.scrollTo({ left: Math.max(0, left - 24), behavior: "smooth" });
  }, [current, narrow]);

  return (
    <div className={cn(narrow && "relative", className)}>
      <div aria-hidden="true" className="tapering-rule" />
      {narrow === "slider" && <div aria-hidden="true" className="index-fade pointer-events-none absolute top-px -right-gutter bottom-px z-10 w-[calc(7.5rem+var(--spacing-gutter))] md:hidden" />}
      {steps && (
        <>
          <div aria-hidden="true" className={cn("pointer-events-none absolute top-px right-0 bottom-px z-10 md:hidden", quiet ? "index-fade-early w-[39px]" : "index-fade w-[70px] [--spacing-gutter:0px]")} />
          <button
            type="button"
            aria-label="Next step"
            onClick={() => onSelect((current + 1) % tabs.length)}
            className="absolute top-1/2 right-0 z-20 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-end text-text-secondary hover:text-text-primary md:hidden"
          >
            <span className="bg-bg-page py-1 pl-2">
              <svg viewBox="0 0 8.5 17" fill="none" stroke="currentColor" aria-hidden="true" className="h-4 w-2">
                <path d="M.5.5 8 8.5.5 16.5" />
              </svg>
            </span>
          </button>
        </>
      )}
      <div
        ref={strip}
        role="tablist"
        aria-label={label}
        className={cn(
          "flex flex-wrap gap-x-6 gap-y-3 py-5",
          narrow && "max-md:flex-nowrap max-md:overflow-x-auto max-md:scrollbar-none",
          narrow === "slider" && "max-md:-mx-gutter max-md:gap-x-3 max-md:py-4 max-md:pr-30 max-md:pl-gutter md:max-lg:py-3",
          steps && "max-md:pr-[70px]",
        )}
      >
        {tabs.map((tab, i) => {
          const active = i === current;
          return (
            <Fragment key={tab}>
              {steps && i > 0 && (
                <span aria-hidden="true" className="type-label font-normal text-text-secondary md:hidden">
                  ·
                </span>
              )}
              <button
                ref={(element) => {
                  buttons.current[i] = element;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={panel}
                onClick={() => onSelect(i)}
                className="group -my-3 flex shrink-0 cursor-pointer items-center gap-2 py-3 outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
              >
                <span className={cn("type-label whitespace-nowrap transition-colors", active ? "text-text-primary" : cn("text-text-secondary group-hover:text-text-primary", quiet && "max-md:font-normal"))}>{tab}</span>
                <span aria-hidden="true" className={cn("relative flex w-18 items-center", narrow === "slider" && "max-md:w-[22px] md:max-lg:w-11", steps && "max-md:hidden")}>
                  <span className={cn("h-px flex-1", active ? "tab-rule-lit" : "bg-line-default group-hover:tab-rule-lit")} />
                  {active && <span className="size-[7px] shrink-0 rounded-full bg-light-glint" />}
                </span>
              </button>
            </Fragment>
          );
        })}
      </div>
      <div aria-hidden="true" className="tapering-rule" />
    </div>
  );
}
