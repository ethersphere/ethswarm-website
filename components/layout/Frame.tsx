import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/** Full-bleed media (e.g. the blog's featured banner), capped at the 1440px wireframe frame. */
export function Frame({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("relative mx-auto w-full max-w-frame", className)}>{children}</div>;
}
