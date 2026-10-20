import { navigation, type NavItem } from "@/data/navigation";

/* Every menu destination, flattened. Used to check references in content files. */
export const destinations: NavItem[] = navigation.flatMap((group) =>
  group.items ?? (group.href ? [{ name: group.label, description: group.description, href: group.href }] : []),
);

export function findDestination(href: string): NavItem | undefined {
  return destinations.find((d) => d.href === href);
}

/** Pages a FAQ may name: every internal menu destination plus the home page. */
export const knownPages = new Set(["/", ...destinations.filter((d) => !d.external).map((d) => d.href.split("#")[0].replace(/(.)\/$/, "$1"))]);
