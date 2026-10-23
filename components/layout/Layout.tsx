import type { ReactNode } from "react";
import { ProofOfLifeStrip } from "@/components/layout/ProofOfLifeStrip";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

/** Page frame: nav, content, footer, and the strip fixed to the bottom of the screen. */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col pb-13 md:pb-8">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <ProofOfLifeStrip />
    </div>
  );
}
