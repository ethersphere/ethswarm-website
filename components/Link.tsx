import type { AnchorHTMLAttributes } from "react";
import { sitePath } from "@/lib/site-path";

export { sitePath };

/*
 * Internal link that works wherever the site is served from (see lib/site-path.ts).
 * Plain <a>, full page loads: no client-side routing, which would use absolute paths.
 */
type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** A link to one of our PDFs (a paper, the manifesto, a use case): it opens in a new tab (Gasper, 24 Oct). */
export const isPdf = (href: string) => /\.pdf(?:[?#]|$)/i.test(href);

export default function Link({ href, ...props }: LinkProps) {
  const pdf = isPdf(href) ? { target: "_blank", rel: "noopener" } : {};
  return <a href={sitePath(href)} {...pdf} {...props} />;
}
