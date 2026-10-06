import Link from "@/components/Link";
import type { ReactNode } from "react";
import type { NavItem } from "@/data/navigation";
import { ChevronRightIcon } from "@/components/icons";
import { cn } from "@/utils/cn";

/*
 * One menu entry: name, one-line description, chevron. Shared by the desktop
 * dropdown and the mobile menu. Planned pages render as plain text.
 */
export function NavLink({ item, className, onNavigate }: { item: NavItem; className?: string; onNavigate?: () => void }) {
  const body: ReactNode = (
    <>
      <span className="min-w-0 flex-1">
        <span className="type-action block text-text-primary group-hover:text-accent-default">{item.name}</span>
        <span className="type-body-small block text-text-secondary">{item.description}</span>
      </span>
      {!item.planned && <ChevronRightIcon className="size-4 shrink-0 text-text-muted" />}
    </>
  );
  const classes = cn("group flex items-center gap-4 py-3.5", className);

  if (item.planned) {
    return (
      <div className={cn(classes, "opacity-60")} title="Coming soon">
        {body}
      </div>
    );
  }
  if (item.external) {
    return (
      <a href={item.href} className={classes} target="_blank" rel="noopener noreferrer" onClick={onNavigate}>
        {body}
      </a>
    );
  }
  return (
    <Link href={item.href} className={classes} onClick={onNavigate}>
      {body}
    </Link>
  );
}
