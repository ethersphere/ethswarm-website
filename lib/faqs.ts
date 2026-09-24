/*
 * FAQs are written once in content/faqs.json and list the pages they appear on.
 * Checked when this module loads (at build time): a bad entry fails the build.
 */
import raw from "@/content/faqs.json";
import { knownPages } from "@/lib/routes";

export type Faq = { id: string; question: string; answer: string[]; pages: string[] };

function check(entries: unknown): Faq[] {
  if (!Array.isArray(entries)) throw new Error("content/faqs.json must be a list");
  const ids = new Set<string>();
  return entries.map((entry, i) => {
    const e = entry as Partial<Faq>;
    const where = `content/faqs.json entry ${i} (${e.id ?? "no id"})`;
    if (typeof e.id !== "string" || !/^[a-z0-9-]+$/.test(e.id)) throw new Error(`${where}: id must be lower-case-with-dashes`);
    if (ids.has(e.id)) throw new Error(`${where}: duplicate id`);
    ids.add(e.id);
    if (typeof e.question !== "string" || !e.question.trim().endsWith("?")) throw new Error(`${where}: question must end with "?"`);
    if (!Array.isArray(e.answer) || e.answer.length === 0 || e.answer.some((p) => typeof p !== "string" || !p.trim()))
      throw new Error(`${where}: answer must be a list of paragraphs`);
    if (!Array.isArray(e.pages) || e.pages.length === 0) throw new Error(`${where}: list at least one page`);
    e.pages.forEach((page) => {
      if (!knownPages.has(page)) throw new Error(`${where}: unknown page "${page}"`);
    });
    return e as Faq;
  });
}

const faqs = check(raw);

export function faqsFor(page: string): Faq[] {
  return faqs.filter((faq) => faq.pages.includes(page));
}
