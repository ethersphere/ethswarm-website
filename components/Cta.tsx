import Link from "@/components/Link";
import { ExternalLinkIcon } from "@/components/icons";
import { cn } from "@/utils/cn";

/*
 * Call-to-action link, from the Components page (7348:3471, 7561:640, 7348:3483; #19):
 * all three 36 tall. Primary is the solid orange block with a near-black label; secondary
 * is flat and bordered with a white label, its stroke climbing on hover; tertiary is a
 * quiet text link, flush with its column, with the orange on the external-link mark.
 * Focus: a 2px light ring outside the control. At 768 the label sits 16 in, not 20 (the 768 frames, #63).
 * Without an `href` (no destination recorded yet) it is drawn the same but is not a link.
 */
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-text-primary";
const styles = {
  primary: "h-9 px-5 md:max-lg:px-4 bg-accent-default text-text-on-accent hover:bg-accent-hover active:bg-accent-pressed focus-visible:outline-offset-[3px]",
  secondary:
    "h-9 px-5 md:max-lg:px-4 border border-line-default text-text-primary hover:border-line-strong hover:bg-bg-surface active:border-line-default active:bg-bg-surface-hover focus-visible:outline-offset-[3px]",
  // A 30px hit area around the drawn 24px line, cancelled by negative margins (component note).
  tertiary: "type-body-small! -mx-2 -my-1.5 gap-1.5 px-2 py-1.5 text-text-secondary hover:text-text-primary focus-visible:outline-offset-0",
};

export function Cta({ href, variant = "primary", className, children }: { href?: string; variant?: keyof typeof styles; className?: string; children: string }) {
  if (!href) return <span className={cn("type-action inline-flex items-center justify-center", styles[variant].replace(/\S*(hover|active|focus-visible):\S*/g, ""), className)}>{children}</span>;
  const external = /^https:\/\//.test(href);
  const classes = cn("group type-action inline-flex items-center justify-center transition-colors", FOCUS, styles[variant], className);
  const mark = variant === "tertiary" && external ? <ExternalLinkIcon className="size-4 shrink-0 text-accent-default group-hover:text-accent-hover group-hover:[stroke-width:1.5]" /> : null;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {mark}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
