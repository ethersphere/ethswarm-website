import { cn } from "@/utils/cn";

/** "Pill" (Figma 7639:1232), the chip kind: 29 high, a half-pixel line/strong edge on page black. */
export function Pill({ children, className }: { children: string; className?: string }) {
  return <span className={cn("type-caption inline-block border-[0.5px] border-line-strong bg-bg-page px-3 py-1.5 whitespace-nowrap text-text-muted", className)}>{children}</span>;
}
