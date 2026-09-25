import type { AnchorHTMLAttributes } from "react";
import { sitePath } from "@/lib/site-path";

export { sitePath };

/*
 * Internal link that works wherever the site is served from (see lib/site-path.ts).
 * Plain <a>, full page loads: no client-side routing, which would use absolute paths.
 */
type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export default function Link({ href, ...props }: LinkProps) {
  return <a href={sitePath(href)} {...props} />;
}
