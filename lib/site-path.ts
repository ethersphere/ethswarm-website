/*
 * A site path written so it works wherever the site is served from: a root (ethswarm.org,
 * *.bzz.link) or a Swarm node / gateway path (localhost:1633/bzz/<hash>/).
 *
 * Every page carries <base href> pointing at the site root (scripts/relativize-build.mjs),
 * so the leading slash goes: the path resolves against that base. A page path gets a
 * trailing slash ("/blog" → "blog/"), because gateways such as *.bzz.link don't redirect
 * "blog" to "blog/". Files ("uploads/x.webp") and external links are left as they are.
 */
export function sitePath(path: string): string {
  if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path; // external, protocol-relative, fragment
  const [, pathname, rest] = path.replace(/^\/+/, "").match(/^([^?#]*)(.*)$/)!;
  if (pathname === "") return `./${rest}`;
  const isPage = !pathname.endsWith("/") && !/\.[a-z0-9]+$/i.test(pathname.split("/").pop()!);
  return `${pathname}${isPage ? "/" : ""}${rest}`;
}
