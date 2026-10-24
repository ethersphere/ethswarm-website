import { cn } from "@/utils/cn";

/*
 * A row of "Category tab"s (Figma 7639:4996) between two tapering rules: each label has a
 * 72px rule after it, plain at rest, lit on hover, and lit with a dot at its end when
 * active; the lit rule fills up to the dot, so the dot ends inside the tab (#26). A 40px
 * hit area round each tab, cancelled by margins. Used for the step index on Inside Swarm and the Swarm news filter.
 *
 * `slider`: at 390 the row is one line that scrolls sideways under a soft right fade, the rules
 * shortened to 22 (Swarm news, Landing 8034:5601; Andrea, #48).
 */
export function CategoryTabs({
  tabs,
  current,
  onSelect,
  label,
  panel,
  slider = false,
  className,
}: {
  tabs: string[];
  current: number;
  onSelect: (i: number) => void;
  label: string;
  panel: string;
  slider?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(slider && "relative", className)}>
      <div aria-hidden="true" className="tapering-rule" />
      {slider && <div aria-hidden="true" className="index-fade pointer-events-none absolute top-px -right-gutter bottom-px z-10 w-[calc(7.5rem+var(--spacing-gutter))] md:hidden" />}
      <div
        role="tablist"
        aria-label={label}
        className={cn(
          "flex flex-wrap gap-x-6 gap-y-3 py-5",
          slider && "max-md:-mx-gutter max-md:flex-nowrap max-md:gap-x-3 max-md:overflow-x-auto max-md:scrollbar-none max-md:py-4 max-md:pr-30 max-md:pl-gutter",
        )}
      >
        {tabs.map((tab, i) => {
          const active = i === current;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={panel}
              onClick={() => onSelect(i)}
              className="group -my-3 flex shrink-0 cursor-pointer items-center gap-2 py-3 outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
            >
              <span className={cn("type-label whitespace-nowrap transition-colors", active ? "text-text-primary" : "text-text-secondary group-hover:text-text-primary")}>{tab}</span>
              <span aria-hidden="true" className={cn("relative flex w-18 items-center", slider && "max-md:w-[22px]")}>
                <span className={cn("h-px flex-1", active ? "tab-rule-lit" : "bg-line-default group-hover:tab-rule-lit")} />
                {active && <span className="size-[7px] shrink-0 rounded-full bg-light-glint" />}
              </span>
            </button>
          );
        })}
      </div>
      <div aria-hidden="true" className="tapering-rule" />
    </div>
  );
}
