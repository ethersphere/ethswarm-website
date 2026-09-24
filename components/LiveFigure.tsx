import type { LiveState } from "@/lib/live/fetch";
import { cn } from "@/utils/cn";

type LiveFigureProps<T> = {
  state: LiveState<T>;
  format: (value: T) => string;
  /** Reserved width so the layout does not shift when the figure arrives. */
  className?: string;
};

/*
 * Shows a live figure. While loading, and with JavaScript off, it shows a muted dash in
 * a fixed-width slot. On failure it shows a dash marked unavailable. Never a fake number.
 */
export function LiveFigure<T>({ state, format, className }: LiveFigureProps<T>) {
  if (state.status === "ok") {
    return <span className={cn("inline-block tabular-nums", className)}>{format(state.value)}</span>;
  }
  return (
    <span
      className={cn("inline-block text-text-muted", className)}
      title={state.status === "error" ? "Unavailable right now" : undefined}
      aria-label={state.status === "error" ? "unavailable" : "loading"}
    >
      —
    </span>
  );
}
