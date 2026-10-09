import Link from "@/components/Link";
import { cn } from "@/utils/cn";

/*
 * Call-to-action link, from the sticker sheet's "CTA /Primary" and "CTA /Secondary":
 * primary is the surface with the orange label; secondary is flat and bordered, and the
 * surface appears on hover.
 */
const styles = {
  primary: "bg-bg-surface text-accent-default hover:bg-bg-surface-hover hover:text-accent-hover active:text-accent-pressed",
  secondary: "text-text-secondary hover:bg-bg-surface",
};

export function Cta({ href, variant = "primary", className, children }: { href: string; variant?: keyof typeof styles; className?: string; children: string }) {
  const classes = cn("type-action inline-flex h-10 items-center justify-center border border-line-default px-5 transition-colors", styles[variant], className);
  if (/^https:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
