import { Fragment } from "react";

/* Renders plain text with [label](https://…) links. Nothing else is interpreted. */
export function InlineLinks({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
        if (!link) return <Fragment key={i}>{part}</Fragment>;
        return (
          <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="text-accent-default hover:underline">
            {link[1]}
          </a>
        );
      })}
    </>
  );
}
