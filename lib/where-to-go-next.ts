/*
 * Each page picks its "Where to go next" destinations in content/where-to-go-next.json.
 * Card names come from the menu, so they cannot drift. Checked at build time.
 */
import raw from "@/content/where-to-go-next.json";
import { findDestination, knownPages } from "@/lib/routes";

export type NextCard = { href: string; name: string; reason: string; external: boolean };
export type NextSteps = { description?: string; cards: NextCard[] };

type RawEntry = { description?: unknown; cards?: { href?: unknown; reason?: unknown }[] };

function check(entries: Record<string, RawEntry>): Record<string, NextSteps> {
  const out: Record<string, NextSteps> = {};
  for (const [page, entry] of Object.entries(entries)) {
    const where = `content/where-to-go-next.json "${page}"`;
    if (!knownPages.has(page)) throw new Error(`${where}: unknown page`);
    if (!Array.isArray(entry.cards) || entry.cards.length !== 4) throw new Error(`${where}: needs exactly 4 cards`);
    out[page] = {
      description: typeof entry.description === "string" ? entry.description : undefined,
      cards: entry.cards.map((card, i) => {
        const destination = typeof card.href === "string" ? findDestination(card.href) : undefined;
        if (!destination) throw new Error(`${where} card ${i}: "${String(card.href)}" is not in the menu`);
        if (destination.planned) throw new Error(`${where} card ${i}: "${destination.name}" is not built yet`);
        if (destination.href === page) throw new Error(`${where} card ${i}: a page cannot point to itself`);
        if (typeof card.reason !== "string" || !card.reason.trim()) throw new Error(`${where} card ${i}: missing reason`);
        return { href: destination.href, name: destination.name, reason: card.reason, external: Boolean(destination.external) };
      }),
    };
  }
  return out;
}

const nextSteps = check(raw as Record<string, RawEntry>);

export function nextStepsFor(page: string): NextSteps | undefined {
  return nextSteps[page];
}
