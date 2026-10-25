import Link from "@/components/Link";
import { ChevronRightIcon, ExternalLinkIcon, GitHubIcon } from "@/components/icons";
import { cn } from "@/utils/cn";

export type LinkKind = "external" | "github" | "internal";

/** The destination mark after a link (Figma "Destination icon", 7348:3623). */
export function DestinationMark({ kind, className }: { kind?: LinkKind; className?: string }) {
  if (kind === "github") return <GitHubIcon className={cn("size-4 shrink-0", className)} />;
  if (kind === "internal") return <ChevronRightIcon className={cn("size-4 shrink-0", className)} />;
  return <ExternalLinkIcon className={cn("size-4 shrink-0", className)} />;
}

/*
 * A standalone text link ("CTA /Tertiary", 7348:3483; #19): JetBrains Mono 14/18 in
 * text/secondary, the orange on its destination mark; on hover the text goes white and
 * the mark a lighter orange at a 1.5 stroke (7348:3483). A 30px hit area around the drawn
 * line (44 at 390, a finger's: #52), cancelled by negative margins so the text stays flush
 * with its column and the layout keeps its height.
 * Without an `href` (no destination recorded yet) it is drawn the same but is not a link.
 */
export function TextLink({ label, href, kind = "external", className }: { label: string; href?: string; kind?: LinkKind; className?: string }) {
  const classes = cn(
    "group type-link -mx-2 -my-1.5 inline-flex items-center gap-1.5 px-2 py-1.5 text-text-secondary max-md:-my-[13px] max-md:py-[13px]",
    href && "transition-colors outline-none hover:text-text-primary focus-visible:outline-2 focus-visible:outline-text-primary",
    className,
  );
  const body = (
    <>
      {label}
      <DestinationMark kind={kind} className={kind === "github" ? "text-text-primary" : cn("text-accent-default", href && "group-hover:text-accent-hover group-hover:[stroke-width:1.5]")} />
    </>
  );
  if (!href) return <span className={classes}>{body}</span>;
  if (kind === "internal" || !/^https?:\/\//.test(href))
    return (
      <Link href={href} className={classes}>
        {body}
      </Link>
    );
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {body}
    </a>
  );
}
