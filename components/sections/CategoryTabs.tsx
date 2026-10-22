import { cn } from "@/utils/cn";

/*
 * A row of "Category tab"s (Figma 7639:4996) between two tapering rules: each label has a
 * 72px rule after it, plain at rest, lit on hover, and lit with a dot at its end when
 * active; the lit rule fills up to the dot, so the dot ends inside the tab (#26). A 40px
 * hit area round each tab, cancelled by margins. Used for the step index on Inside Swarm (and the Swarm news filter, once built).
 */
export function CategoryTabs({ tabs, current, onSelect, label, panel, className }: { tabs: string[]; current: number; onSelect: (i: number) => void; label: string; panel: string; className?: string }) {
  return (
    <div className={className}>
      <div aria-hidden="true" className="tapering-rule" />
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-x-6 gap-y-3 py-5">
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
              className="group -my-3 flex cursor-pointer items-center gap-2 py-3 outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
            >
              <span className={cn("type-label transition-colors", active ? "text-text-primary" : "text-text-secondary group-hover:text-text-primary")}>{tab}</span>
              <span aria-hidden="true" className="relative flex w-18 items-center">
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
