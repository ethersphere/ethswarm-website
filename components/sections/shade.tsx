/*
 * Gradient stops for the soft page-black shapes drawn over artwork on the hi-fi frames.
 * They take the colour from `currentColor`, so the SVG that uses them sets `text-bg-page`.
 */

/** Figma's eased fade: eleven stops between clear (0) and solid (1). */
const EASE = [0, 0.028, 0.104, 0.216, 0.352, 0.5, 0.648, 0.784, 0.896, 0.972, 1];

/** A linear fade; `to` says which end is solid. */
export function FadeStops({ to }: { to: "start" | "end" }) {
  return (
    <>
      {EASE.map((solid, i) => (
        <stop key={i} offset={i / 10} stopColor="currentColor" stopOpacity={to === "end" ? solid : 1 - solid} />
      ))}
    </>
  );
}

/** An oval's falloff, as pairs of [offset, opacity] from its centre outwards. */
export function OvalStops({ stops }: { stops: [number, number][] }) {
  return (
    <>
      {stops.map(([offset, opacity]) => (
        <stop key={offset} offset={offset} stopColor="currentColor" stopOpacity={opacity} />
      ))}
    </>
  );
}

/** Solid to just past half its radius, then easing out: the oval behind hero text. */
export const SPOT: [number, number][] = [
  [0, 1],
  [0.537218, 1],
  [0.606635, 0.939],
  [0.676053, 0.784],
  [0.74547, 0.575],
  [0.814887, 0.352],
  [0.884305, 0.156],
  [0.953722, 0.028],
  [1, 0],
];
