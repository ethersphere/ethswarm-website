import type { AnchorHTMLAttributes } from "react";

/*
 * Internal link that works wherever the site is served from: a root (ethswarm.org,
 * *.bzz.link) or a Swarm node / gateway path (localhost:1633/bzz/<hash>/).
 *
 * Every page carries <base href> pointing at the site root (scripts/relativize-build.mjs),
 * so a site path is written WITHOUT its leading slash and resolves against that base.
 * Plain <a>, full page loads: no client-side routing, which would use absolute paths.
 */
export function sitePath(path: string): string {
  if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path; // external, protocol-relative, fragment
  const relative = path.replace(/^\/+/, "");
  return relative === "" ? "./" : relative;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export default function Link({ href, ...props }: LinkProps) {
  return <a href={sitePath(href)} {...props} />;
}
