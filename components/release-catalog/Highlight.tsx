/** Marks case-insensitive matches of `term` in `text`. No HTML strings, so nothing to escape. */
export function Highlight({ text, term }: { text: string; term: string }) {
  if (!term) return <>{text}</>;
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "ig"));
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded-sm bg-placeholder-status-active text-text-primary">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}
