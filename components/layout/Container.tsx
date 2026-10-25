import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/** Centred content column: 1160px on desktop, 24–32px gutters below that (#43). */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-content px-gutter xl:px-0", className)}>{children}</div>;
}
