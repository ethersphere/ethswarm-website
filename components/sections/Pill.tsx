import { cn } from "@/utils/cn";

/** "Pill" (Figma 7639:1232), the chip kind: 29 high, a half-pixel line/strong edge on page black. */
export function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("type-caption hairline inline-block bg-bg-page px-3 py-1.5 whitespace-nowrap text-text-muted", className)}>{children}</span>;
}
