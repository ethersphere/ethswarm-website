import { ChevronDownIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { faqsFor } from "@/lib/faqs";
import { InlineLinks } from "@/lib/inline-links";
import { cn } from "@/utils/cn";

type FaqSectionProps = {
  /** The page this section sits on; shows the FAQs that list it. */
  page: string;
  label?: string;
  title?: string;
  tone?: "page" | "surface";
};

/*
 * "Swarm field notes" FAQ block, from the Figma FAQ_bundle and Accordion components.
 * Native <details>, so questions open and close without JavaScript and by keyboard.
 */
export function FaqSection({
  page,
  label = "Swarm field notes",
  title = "Short questions, longer answers",
  tone = "page",
}: FaqSectionProps) {
  const faqs = faqsFor(page);
  if (faqs.length === 0) return null;

  return (
    <section className={tone === "page" ? "bg-bg-page" : "bg-bg-surface"} aria-labelledby={`faq-${page}`}>
      <Container className="py-20">
        <div className="border-l-2 border-accent-default pl-[13px]">
          <p className="type-label text-text-muted uppercase">{label}</p>
          <h2 id={`faq-${page}`} className="type-h3 mt-3 text-text-primary">
            {title}
          </h2>
        </div>
        <div className="mt-6">
          {faqs.map((faq) => (
            <details key={faq.id} className="group border-b border-line-strong last:border-b-0">
              <summary
                className={cn(
                  "type-body flex cursor-pointer list-none items-center justify-between gap-6 py-4.5 text-text-secondary",
                  "hover:text-text-primary [&::-webkit-details-marker]:hidden",
                )}
              >
                {faq.question}
                <ChevronDownIcon className="size-4 shrink-0 text-text-muted transition-transform group-open:rotate-180" />
              </summary>
              <div className="type-body-small max-w-[42.5rem] space-y-2 pb-5 text-text-secondary">
                {faq.answer.map((paragraph, i) => (
                  <p key={i}>
                    <InlineLinks text={paragraph} />
                  </p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
