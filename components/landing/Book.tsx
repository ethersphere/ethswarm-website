import { Cta } from "@/components/Cta";
import { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { book } from "@/data/landing";

/*
 * "The Book of Swarm" (Figma 7669:10435): the two dot fields with their mask and shades
 * baked into one background (the section's art layers, exported together), the text, and
 * the cover. The cover export carries its own border and the two drop shadows, so it is
 * placed 48px left and 24px up of the 360x511 box it sits in.
 */
export function Book() {
  return (
    <section className="relative overflow-hidden pt-2.5" aria-labelledby="book-of-swarm">
      <div aria-hidden="true" className="art-landing-book pointer-events-none absolute inset-0 bg-cover bg-top bg-no-repeat" />
      <Container className="relative py-20">
        <div className="flex max-w-[60.5rem] flex-col gap-16 md:flex-row md:items-center">
          <div className="max-w-[34rem]">
            <h2 id="book-of-swarm" className="type-h2 text-text-primary">
              {book.title}
            </h2>
            <p className="type-body mt-2 text-text-muted">{book.subtitle}</p>
            <p className="type-body mt-12 text-text-secondary">{book.text}</p>
            <Cta href={book.action.href} variant="secondary" className="mt-6">
              {book.action.label}
            </Cta>
          </div>
          <div className="relative h-[511px] w-[360px] shrink-0">
            <img
              src={sitePath("/images/landing/book-of-swarm-cover.webp")}
              alt="The Book of Swarm, by Viktor Trón: cover"
              width={456}
              height={607}
              loading="lazy"
              className="absolute -top-6 -left-12 max-w-none"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
