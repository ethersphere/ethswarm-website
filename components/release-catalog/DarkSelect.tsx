import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/utils/cn";

type Option = { value: string; label: string };

/*
 * A select whose open list stays dark: the browser's own <select> list is drawn by the
 * operating system (light, with a blue highlight, on a Mac in light mode). Andrea, #8.
 * Styled after design/release-catalog.html (.custom-select). Keyboard and screen readers
 * follow the WAI-ARIA "select-only combobox" pattern: focus stays on the button, arrows
 * move, Enter/Space picks, Escape closes, a letter jumps to the next match.
 */
export function DarkSelect({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  className?: string;
}) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const selected = Math.max(0, options.findIndex((o) => o.value === value));
  const [active, setActive] = useState(selected);

  // Close on a click anywhere else.
  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Keep the active option in view inside the list (not the page).
  useEffect(() => {
    if (!open) return;
    const list = listRef.current;
    const item = list?.children[active] as HTMLElement | undefined;
    if (!list || !item) return;
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
  }, [open, active]);

  const show = () => {
    setActive(selected);
    setOpen(true);
  };
  const pick = (index: number) => {
    const option = options[index];
    if (option) onChange(option.value);
    setOpen(false);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = options.length - 1;
    const move = (to: number) => {
      event.preventDefault();
      if (!open) return show();
      setActive(Math.max(0, Math.min(last, to)));
    };
    switch (event.key) {
      case "ArrowDown":
        return move(active + 1);
      case "ArrowUp":
        return move(active - 1);
      case "Home":
        return move(0);
      case "End":
        return move(last);
      case "PageDown":
        return move(active + 10);
      case "PageUp":
        return move(active - 10);
      case "Enter":
      case " ":
        event.preventDefault();
        return open ? pick(active) : show();
      case "Escape":
        if (open) {
          event.preventDefault();
          setOpen(false);
        }
        return;
      case "Tab":
        if (open) pick(active);
        return;
      default:
        // Type a letter or digit to jump to the next option starting with it.
        if (event.key.length === 1 && /\S/.test(event.key)) {
          const key = event.key.toLowerCase();
          const start = open ? active : selected;
          for (let i = 1; i <= options.length; i++) {
            const index = (start + i) % options.length;
            if (options[index].label.toLowerCase().startsWith(key)) {
              if (open) setActive(index);
              else onChange(options[index].value);
              break;
            }
          }
        }
    }
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className="type-label-value flex h-9 w-full min-w-35 items-center border border-line-default pr-8 pl-3 text-left whitespace-nowrap text-text-primary transition-colors outline-none hover:border-line-strong focus-visible:border-light-edge"
      >
        {options[selected]?.label}
        {/* "Caret" in the frame: a hairline 16 by 7.5, 13 from the right edge. */}
        <svg
          viewBox="0 0 17 8.5"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
          className={cn("pointer-events-none absolute top-1/2 right-[13px] h-[7.5px] w-4 -translate-y-1/2 text-text-secondary", open && "rotate-180")}
        >
          <path d="M.5.5 8.5 8 16.5.5" />
        </svg>
      </button>
      <ul
        ref={listRef}
        id={`${id}-list`}
        role="listbox"
        aria-label={label}
        hidden={!open}
        className="type-label-value absolute top-[calc(100%+4px)] left-0 z-40 max-h-60 min-w-full overflow-y-auto border border-line-default bg-bg-surface [scrollbar-color:var(--color-line-default)_transparent] [scrollbar-width:thin]"
      >
        {options.map((option, i) => (
          <li
            key={option.value}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === selected}
            onMouseDown={(event) => event.preventDefault()} // keep focus on the button
            onMouseEnter={() => setActive(i)}
            onClick={() => pick(i)}
            className={cn(
              "cursor-pointer px-3 py-[9px] whitespace-nowrap",
              i === active ? "bg-bg-surface-hover" : undefined,
              i === selected ? "text-text-primary" : "text-text-secondary",
            )}
          >
            {option.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
