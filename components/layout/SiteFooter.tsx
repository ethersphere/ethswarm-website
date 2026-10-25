import Link from "@/components/Link";
import { Fragment } from "react";
import { community, foundationLinks, mission, newsletter, privacyHref } from "@/data/footer";
import { Logo } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { NewsletterReply } from "@/components/layout/NewsletterReply";

const buildYear = new Date(process.env.BUILD_TIME ?? Date.now()).getUTCFullYear();

function Dot() {
  return <span aria-hidden="true" className="size-[3px] shrink-0 rounded-full bg-current" />;
}

/*
 * Footer, from the dark "Footer_full width" component (Figma 7363:533 sticker sheet, as
 * used on the Release Catalog hi-fi frame 7348:4496): the mission and Foundation links,
 * the newsletter, and the community links, on the page black. The tapering rule sits
 * directly above it on every hi-fi frame (7514:149, 7523:3000).
 * Below 768 ("footer · 390", #44): one column, community links two to a row, the year and
 * Privacy Policy at the foot. From 768 ("footer · 768"): identity, newsletter, community.
 */
export function SiteFooter() {
  return (
    <footer className="bg-bg-page">
      <div aria-hidden="true" className="horizon-rule" />
      <Container className="pt-14 pb-4 md:py-16 lg:pt-24">
        <div className="flex flex-col gap-8 md:flex-row lg:gap-0">
          <div className="md:min-w-0 md:flex-1 lg:w-[36.875rem] lg:flex-none lg:shrink-0">
            {/* At 390 the mark sits 2 down in its 30 box (footer · 390, 8020:11896). */}
            <Logo className="h-7 w-27 text-logo-rest max-md:mt-0.5" />
            <p className="type-body-small mt-2 max-w-90 text-text-secondary max-md:leading-5">{mission}</p>
            <p className="type-body-small mt-4 flex items-center gap-[9px] text-text-secondary max-md:leading-5 md:mt-[1.125rem]">
              {foundationLinks.map((link, i) => (
                <Fragment key={link.href}>
                  {i > 0 && <Dot />}
                  <Link href={link.href} className="inline-block hover:text-text-primary">
                    {link.name}
                  </Link>
                </Fragment>
              ))}
            </p>
            <p className="type-caption mt-2 hidden md:flex items-center gap-3 text-text-muted">
              <span>{buildYear}</span>
              <Dot />
              <Link href={privacyHref} className="inline-block hover:text-text-primary">
                Privacy Policy
              </Link>
            </p>
          </div>

          <div className="flex flex-col gap-8 md:flex-row md:gap-12 lg:gap-20">
            <div className="md:w-[13.4375rem]">
              <h2 className="type-caption text-text-muted max-md:type-label">NEWSLETTER</h2>
              <form id="newsletter" method="post" action={newsletter.action} className="mt-4 scroll-mt-24">
                {/* The signup row is 215 at every width, also in the 342 column at 390 (Andrea, #44, 25 Oct). */}
                <label className="flex h-9 w-[13.4375rem] items-center gap-2 border-b border-line-strong pr-2">
                  <span className="sr-only">Email address</span>
                  <input
                    type="email"
                    name="mauticform[email_address]"
                    required
                    placeholder="Your email address"
                    className="type-body-small w-full bg-transparent text-text-primary outline-none placeholder:text-text-muted"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="type-body-small -mr-1.5 grid size-6 shrink-0 place-items-center text-accent-default hover:text-accent-hover active:text-accent-pressed"
                  >
                    →
                  </button>
                </label>
                <NewsletterReply />
                <input type="hidden" name="mauticform[formId]" value={newsletter.formId} />
                <input type="hidden" name="mauticform[formName]" value={newsletter.formName} />
                <input type="hidden" name="mauticform[gdpr_accepted]" value="1" />
                <input type="hidden" name="mauticform[i_consent_to_gathering_an]" value="1" />
                {/* 13/24 in Figma, not one of the text styles. */}
                <p className="mt-1 font-sans text-[0.8125rem] leading-6 text-text-muted">
                  By subscribing, you agree to receive updates from the Swarm Project.
                </p>
              </form>
            </div>

            {/* 102 wide at 768 (footer · 768, 8020:11943), so the identity column is the frame's 307. */}
            <div className="md:max-lg:w-[6.375rem]">
              <h2 className="type-caption text-text-muted max-md:type-label">COMMUNITY</h2>
              {/* Below 768, two to a row (Discord, Twitter/X / LinkedIn, Reddit / YouTube). */}
              <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 md:block">
                {community.map(({ name, href }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-body-small block py-1 pr-1.5 text-text-secondary hover:text-text-primary max-md:leading-5"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <p className="type-caption mt-8 flex md:hidden items-center gap-3 text-text-muted">
              <span>{buildYear}</span>
              <Dot />
              <Link href={privacyHref} className="inline-block hover:text-text-primary">
                Privacy Policy
              </Link>
            </p>
      </Container>
    </footer>
  );
}
