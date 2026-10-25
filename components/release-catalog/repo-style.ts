import type { Repo } from "@/lib/releases/types";

/*
 * Each project's colour, from the palette in Andrea's Release Catalog design
 * (design/release-catalog.html): bee = green/name, bee-js = light/edge,
 * swarm-cli = text/secondary. Full class names, so Tailwind finds them.
 */
export const REPO_STYLE: Record<Repo, { text: string; border: string; bg: string }> = {
  bee: { text: "text-green-name", border: "border-green-name", bg: "bg-green-name" },
  "bee-js": { text: "text-light-edge", border: "border-light-edge", bg: "bg-light-edge" },
  "swarm-cli": { text: "text-text-secondary", border: "border-text-secondary", bg: "bg-text-secondary" },
};
