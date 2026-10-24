import { Fragment, useEffect, useRef, useState } from "react";
import { ExternalLinkIcon } from "@/components/icons";
import type { Category, Project } from "@/data/collaborations";
import { cn } from "@/utils/cn";

/** The strip's chevron (Figma 7542:242): a hairline in a 44px target. */
function StripChevron({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" aria-hidden="true" className={cn("size-11", back && "-scale-x-100")}>
      <path d="M36.5 14 44 22l-7.5 8" />
    </svg>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col gap-4 py-10 first:pt-0 max-md:gap-6">
      <header className="flex flex-col items-start gap-1.5">
        {project.role && <p className="type-label text-text-secondary">{project.role}</p>}
        <h4 className="type-h3 text-text-primary">
          {project.href ? (
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2.5 hover:text-text-primary">
              {/* "Project name + link" (7777:14584): 10 to its cue; on hover the mark lighter and heavier. Figma also
                  takes the name to Vend Sans 600, which is not self-hosted. */}
              {project.name}
              <ExternalLinkIcon className="size-[22px] shrink-0 text-accent-default group-hover:text-accent-hover group-hover:[stroke-width:1.5]" />
            </a>
          ) : (
            project.name
          )}
        </h4>
        {project.tag && <p className="type-caption text-text-muted uppercase">{project.tag}</p>}
      </header>
      {project.text && <p className="type-body max-w-[40rem] text-text-secondary">{project.text}</p>}
      {project.context && (
        <div className="max-w-[40rem]">
          <p className="type-inline-emphasis text-text-muted">In context</p>
          <p className="type-body-small mt-1.5 text-text-secondary">{project.context}</p>
        </div>
      )}
    </article>
  );
}

/*
 * "Category browser" (Figma 7543:265, prototyped): a strip of category tabs that stays
 * under the menu, and one panel of projects at a time.
 *
 * - The strip scrolls sideways; a marker sits under the current tab and moves with it.
 * - The right chevron goes to the next category and, from the last one, back to the
 *   first. The left chevron is absent until the strip has scrolled: its absence says
 *   "you are at the start". It goes one category back and never wraps.
 * - Without JavaScript every panel is shown, one under the other (see the noscript rule).
 *
 * At 390 (8079:8090, #49) the strip is the step index Developer Hub's Build with uses: one line
 * between two tapering rules, a middle dot between the categories, the current one lit, a fade
 * and a chevron to the next at the right. The category's title leads at 24 over its projects
 * at 16, 48 above them; each panel is as tall as its projects.
 */
export function CategoryBrowser({ categories }: { categories: Category[] }) {
  const [current, setCurrent] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [marker, setMarker] = useState({ left: 0, width: 0 });
  const root = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Keep the marker under the current tab, and that tab in view inside the strip.
  useEffect(() => {
    const place = () => {
      const tab = tabs.current[current];
      const view = strip.current;
      if (!tab || !view) return;
      setMarker({ left: tab.offsetLeft, width: tab.offsetWidth });
      const target = Math.max(0, Math.min(tab.offsetLeft - 32, view.scrollWidth - view.clientWidth));
      const visible = tab.offsetLeft >= view.scrollLeft && tab.offsetLeft + tab.offsetWidth <= view.scrollLeft + view.clientWidth;
      if (!visible || current === 0) view.scrollTo({ left: current === 0 ? 0 : target, behavior: "smooth" });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [current]);

  const go = (index: number) => {
    setCurrent(index);
    // A shorter panel can leave the reader below the section: bring its top back into view.
    const top = root.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) root.current?.scrollIntoView({ block: "start" });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (current + step + categories.length) % categories.length;
    go(next);
    tabs.current[next]?.focus();
  };

  return (
    <div ref={root} className="category-browser scroll-mt-9">
      <noscript>
        <style>{".category-browser [role=tabpanel]{display:flex!important}.category-browser .category-strip{display:none}"}</style>
      </noscript>

      <div className="category-strip sticky top-11 z-20 -mx-gutter bg-bg-page px-gutter py-3.5 max-md:py-0 lg:top-9 xl:mx-0 xl:px-0">
        <div aria-hidden="true" className="tapering-rule md:hidden" />
        <div className="relative h-7 max-md:h-[55px]">
          <div
            ref={strip}
            onScroll={(event) => setScrolled(event.currentTarget.scrollLeft > 0)}
            className="relative h-7 overflow-x-auto overflow-y-clip scrollbar-none max-lg:-top-2 max-lg:h-11 max-lg:py-2 max-md:top-0 max-md:h-[55px] max-md:pt-[19px] max-md:pr-[70px] max-md:pb-5 md:mr-[68px]"
          >
            <div role="tablist" aria-label="Projects by use case" onKeyDown={onKeyDown} className="relative flex w-max gap-8 max-md:gap-[18px]">
              {categories.map((category, i) => (
                <Fragment key={category.name}>
                  {i > 0 && (
                    <span aria-hidden="true" className="type-label text-text-secondary md:hidden">
                      ·
                    </span>
                  )}
                  <button
                    ref={(element) => {
                      tabs.current[i] = element;
                    }}
                    type="button"
                    role="tab"
                    id={`category-tab-${i}`}
                    aria-selected={i === current}
                    aria-controls={`category-panel-${i}`}
                    tabIndex={i === current ? 0 : -1}
                    onClick={() => go(i)}
                    className={cn(
                      "type-label h-7 cursor-pointer whitespace-nowrap pb-3 transition-colors max-md:h-4 max-md:pb-0",
                      i === current ? "text-text-primary" : "font-normal text-text-secondary hover:text-text-primary",
                    )}
                  >
                    {category.name}
                  </button>
                </Fragment>
              ))}
              <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] bg-text-primary transition-[translate,width] duration-300 max-md:hidden" style={{ translate: `${marker.left}px`, width: marker.width }} />
            </div>
          </div>
          {scrolled && (
            <button type="button" aria-label="Previous category" onClick={() => go(Math.max(0, current - 1))} className="absolute -top-3.5 left-0 hidden cursor-pointer bg-bg-page text-text-secondary hover:text-text-primary md:block">
              <StripChevron back />
            </button>
          )}
          <button type="button" aria-label="Next category" onClick={() => go((current + 1) % categories.length)} className="absolute -top-3.5 right-0 hidden cursor-pointer text-text-secondary hover:text-text-primary md:block">
            <StripChevron />
          </button>
          <div aria-hidden="true" className="index-fade pointer-events-none absolute inset-y-0 right-0 z-10 w-[70px] [--spacing-gutter:0px] md:hidden" />
          <button
            type="button"
            aria-label="Next category"
            onClick={() => go((current + 1) % categories.length)}
            className="absolute top-1/2 right-0 z-20 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-end text-text-secondary hover:text-text-primary md:hidden"
          >
            <span className="bg-bg-page py-1 pl-2">
              <svg viewBox="0 0 8.5 17" fill="none" stroke="currentColor" aria-hidden="true" className="h-4 w-2">
                <path d="M.5.5 8 8.5.5 16.5" />
              </svg>
            </span>
          </button>
        </div>
        <div aria-hidden="true" className="tapering-rule md:hidden" />
      </div>

      <div className="mt-[50px] overflow-x-clip max-md:mt-12">
        {categories.map((category, i) => (
          <div
            key={category.name}
            role="tabpanel"
            id={`category-panel-${i}`}
            aria-labelledby={`category-tab-${i}`}
            className={cn("flex-col gap-10 max-md:gap-12 lg:flex-row lg:items-start lg:gap-20", i === current ? "panel-in flex" : "hidden")}
          >
            <div className="lg:sticky lg:top-[142px] lg:w-[340px] lg:shrink-0">
              {/* A heading over a set of items leads at 24 where the items sit at 16 (#49); 20 at desktop. */}
              <h3 className="type-h3 text-text-primary max-md:type-h2">{category.name}</h3>
              <p className="type-body mt-3 text-text-secondary">{category.lead}</p>
            </div>
            <div className="min-w-0 flex-1">
              {category.projects.map((project, n) => (
                <div key={project.name}>
                  {n > 0 && <div aria-hidden="true" className="h-px bg-linear-to-r from-line-default to-light-edge" />}
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
