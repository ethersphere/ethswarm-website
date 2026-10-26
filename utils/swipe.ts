import { type TouchEvent, useRef } from "react";

/*
 * A sideways swipe for the story carousels below 1024 (Andrea, #75: every swipeable section
 * behaves the same). A swipe is a touch that moves at least 40px sideways and more sideways than
 * down, so scrolling the page past the carousel never steps it. Left is the next story, right the
 * previous; `step` gets 1 or -1. Spread the result on the carousel's element.
 */
export function useSwipe(step: (by: 1 | -1) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart(event: TouchEvent) {
      const t = event.touches[0];
      start.current = event.touches.length === 1 && window.matchMedia("(width < 64rem)").matches ? { x: t.clientX, y: t.clientY } : null;
    },
    onTouchEnd(event: TouchEvent) {
      const from = start.current;
      start.current = null;
      if (!from) return;
      const t = event.changedTouches[0];
      const dx = t.clientX - from.x;
      if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(t.clientY - from.y)) return;
      step(dx < 0 ? 1 : -1);
    },
  };
}
