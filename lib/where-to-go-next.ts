/*
 * "Where to go next" per page, transcribed from each page's wireframe into
 * content/where-to-go-next.json. Checked at build time.
 */
import raw from "@/content/where-to-go-next.json";
import { isPlanned, knownPages } from "@/lib/routes";

/** No href: a placeholder card from the sticker sheet, shown without a link. */
export type NextCard = { label: string; href?: string; text: string; link: string; external: boolean };
/** "page": bg-page section with bg-surface cards. "surface": bg-surface section with bg-page cards. */
export type NextSteps = { title: string; description?: string; tone: "page" | "surface"; cards: NextCard[] };

type RawCard = { label?: unknown; href?: unknown; text?: unknown; link?: unknown };
/** placeholder: true — the sticker-sheet placeholder, used until the wireframe specifies cards. */
type RawEntry = { title?: unknown; description?: unknown; tone?: unknown; placeholder?: unknown; cards?: RawCard[] };

const isText = (value: unknown): value is string => typeof value === "string" && value.trim() !== "";

function check(entries: Record<string, RawEntry>): Record<string, NextSteps> {
  const out: Record<string, NextSteps> = {};
  for (const [page, entry] of Object.entries(entries)) {
    const where = `content/where-to-go-next.json "${page}"`;
    if (!knownPages.has(page)) throw new Error(`${where}: unknown page`);
    if (!isText(entry.title)) throw new Error(`${where}: missing title`);
    if (entry.description !== undefined && !isText(entry.description)) throw new Error(`${where}: empty description`);
    if (entry.tone !== "page" && entry.tone !== "surface") throw new Error(`${where}: tone must be "page" or "surface"`);
    // Four as drawn; two where the frame's other destinations aren't built yet (Papers).
    if (!Array.isArray(entry.cards) || ![2, 4].includes(entry.cards.length)) throw new Error(`${where}: needs 4 cards (or 2)`);

    out[page] = {
      title: entry.title,
      description: entry.description as string | undefined,
      tone: entry.tone,
      cards: entry.cards.map((card, i) => {
        const at = `${where} card ${i}`;
        // An empty text is allowed: the description is missing from the frame (never XXX).
        if (!isText(card.label) || typeof card.text !== "string" || !isText(card.link)) throw new Error(`${at}: needs label, text and link`);
        if (entry.placeholder === true && card.href === undefined) {
          return { label: card.label, text: card.text, link: card.link, external: false };
        }
        if (!isText(card.href)) throw new Error(`${at}: missing href`);
        const external = /^https:\/\//.test(card.href);
        // A card may point at a section of a page ("/run-a-node/#reference-setup"): check the page.
        const target = card.href.split("#")[0].replace(/(.)\/$/, "$1");
        if (!external && !knownPages.has(target)) throw new Error(`${at}: unknown page "${card.href}"`);
        if (target === page) throw new Error(`${at}: a page cannot point to itself`);
        // Not built yet (Research Hub): the card as drawn, as plain text, until the page exists.
        if (!external && isPlanned(card.href)) return { label: card.label, text: card.text, link: card.link, external: false };
        return { label: card.label, href: card.href, text: card.text, link: card.link, external };
      }),
    };
  }
  return out;
}

const nextSteps = check(raw as Record<string, RawEntry>);

export function nextStepsFor(page: string): NextSteps | undefined {
  return nextSteps[page];
}
