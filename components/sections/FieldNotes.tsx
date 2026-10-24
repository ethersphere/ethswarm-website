import { ChevronRightIcon } from "@/components/icons";
import { TextLink } from "@/components/sections/TextLink";
import type { LinkKind } from "@/components/sections/TextLink";
import { cn } from "@/utils/cn";

export type FieldNote = { question: string; answer: string[]; references: { label: string; href?: string; kind?: LinkKind }[] };

/*
 * "Section / Field notes" (Figma 7824:10847), in a Run a Node persona branch or on its own
 * (Tokenomics): the eyebrow and
 * heading beside a 2px rule, then Accordion questions (7669:6369) between line/default
 * dividers. Native <details>, so the notes open without JavaScript and by keyboard.
 * Hover lights the two dividers above and below the question, at the list's 16px gap
 * (.row-lit), and brightens the question. An open note puts its reference links side by
 * side under the answer.
 *
 * At 390 (Tokenomics 8079:9512, #49) no rule beside the heading, and the questions 56 apart:
 * each keeps a 44 hit area, drawn 24 tall.
 */
/** `closed`: a divider after the last question too (the Tokenomics frame; Run a Node has none). */
export function FieldNotes({ notes, id, className, closed = false }: { notes: FieldNote[]; id: string; className?: string; closed?: boolean }) {
  return (
    <section aria-labelledby={id} className={cn("mt-8 pb-20 lg:px-20", className)}>
      {/* The rule is a line on the frame's 220 column; the heading starts 16 after it. */}
      <div className="flex items-center gap-3.5">
        <span aria-hidden="true" className="h-[57px] w-0.5 shrink-0 bg-line-default max-md:hidden" />
        <div>
          <p className="type-label text-text-secondary">Swarm field notes</p>
          <h3 id={id} className="type-h3 mt-2 text-text-primary">
            Going deeper
          </h3>
        </div>
      </div>
      <div className="mt-12 flex flex-col gap-4 lg:px-4">
        {notes.map((note, i) => (
          <div key={note.question} className="contents">
            {/* Dividers are lines in the frame: drawn, but taking no height. */}
            {i > 0 && <hr aria-hidden="true" className="-mb-px border-line-default" />}
            <details className="group/note">
              <summary className="row-lit flex after:bottom-[-17px] min-h-[30px] max-lg:-my-[7px] max-lg:min-h-11 max-lg:[--row-gap:9px] max-lg:after:bottom-[-10px] max-md:-my-2.5 max-md:[--row-gap:6px] max-md:after:bottom-[-7px] cursor-pointer list-none items-center gap-4 pr-4 text-text-secondary transition-colors outline-none hover:text-text-primary focus-visible:text-text-primary [&::-webkit-details-marker]:hidden">
                <span className="type-body-small flex-1">{note.question}</span>
                <ChevronRightIcon strokeWidth={1} className="size-4 shrink-0 rotate-90 text-text-secondary group-open/note:-rotate-90" />
              </summary>
              <div className="type-body-small mt-3 max-w-[45.75rem] space-y-4 text-text-secondary">
                {note.answer.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {note.references.length > 0 && (
                <div className="flex flex-wrap gap-6 pt-6 pb-3">
                  {note.references.map((reference) => (
                    <TextLink key={reference.label} label={reference.label} href={reference.href} kind={reference.kind} className="mx-0 px-0" />
                  ))}
                </div>
              )}
            </details>
          </div>
        ))}
        {closed && <hr aria-hidden="true" className="-mb-px border-line-default" />}
      </div>
    </section>
  );
}
