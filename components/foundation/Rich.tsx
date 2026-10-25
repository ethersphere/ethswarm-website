import { Fragment } from "react";
import Link from "@/components/Link";

/** A paragraph of copy: "**bold**" and "[label](href)" become strong text and links. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/);
  return (
    <>
      {parts.map((part, i) => {
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i} className="font-medium text-paper-text-primary">{bold[1]}</strong>;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const cls = "text-paper-text-primary underline underline-offset-2 hover:no-underline";
          if (/^(https?:|mailto:)/.test(href))
            return (
              <a key={i} href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {label}
              </a>
            );
          return (
            <Link key={i} href={href} className={cls}>
              {label}
            </Link>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
