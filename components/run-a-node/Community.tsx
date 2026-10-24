import { DiscordIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { Pill } from "@/components/sections/Pill";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { TextLink } from "@/components/sections/TextLink";
import { community } from "@/data/run-a-node";

/* "Community" (Figma 7802:6989): the channel's topics, and an operator in their own words. */
export function Community() {
  return (
    <section aria-labelledby="community">
      <Container className="pt-20 pb-[7.5rem] max-md:pb-14">
        <SectionHeading id="community" label={community.label} title={community.title} />
        <div className="mt-6 grid items-start gap-12 max-md:gap-6 md:grid-cols-2 md:gap-16">
          <div>
            <p className="type-body text-text-secondary">{community.text}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {community.topics.map((topic) => (
                <li key={topic}>
                  <Pill>{topic}</Pill>
                </li>
              ))}
            </ul>
            {/* The frame's CTA /Tertiary keeps a 36px box, the label centred in it. */}
            <div className="mt-8 flex h-9 items-center">
              <TextLink label={community.link.label} href={community.link.href} />
            </div>
          </div>
          {/* At 390 the rule sits 16 from the copy and ends where it ends (#52). */}
          <figure className="border-l-2 border-line-strong py-4 pr-8 pl-[30px] max-md:py-0 max-md:pr-0 max-md:pl-3.5">
            <figcaption className="type-label flex items-center gap-3 text-text-muted">
              <DiscordIcon className="size-8 shrink-0 text-text-primary" />
              {community.quote.label}
            </figcaption>
            <blockquote className="type-body-small mt-2 text-text-secondary">{community.quote.text}</blockquote>
          </figure>
        </div>
      </Container>
    </section>
  );
}
