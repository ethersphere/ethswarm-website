import Link from "@/components/Link";
import { Fragment } from "react";
import type { ComponentType, SVGProps } from "react";
import { community, foundationLinks, mission, newsletter, privacyHref, type SocialName } from "@/data/footer";
import { upcomingEvents } from "@/data/events";
import { DiscordIcon, LinkedInIcon, Logo, RedditIcon, XIcon, YouTubeIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { cn } from "@/utils/cn";

const socialIcons: Record<SocialName, ComponentType<SVGProps<SVGSVGElement>>> = {
  Discord: DiscordIcon,
  "Twitter/X": XIcon,
  LinkedIn: LinkedInIcon,
  Reddit: RedditIcon,
  YouTube: YouTubeIcon,
};

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const buildYear = new Date(process.env.BUILD_TIME ?? Date.now()).getUTCFullYear();

function Dot() {
  return <span aria-hidden="true" className="size-[3px] rounded-full bg-current" />;
}

/*
 * Footer, from the Figma "Footer_full width" component. Two variants differ only in
 * background: "surface" (bg-surface, default) and "page" (bg-page) — pick whichever
 * contrasts with the section above it.
 */
export function SiteFooter({ tone = "surface" }: { tone?: "surface" | "page" }) {
  const events = upcomingEvents();

  return (
    <footer className={cn(tone === "surface" ? "bg-bg-surface" : "bg-bg-page")}>
      <Container className="pt-16 pb-5 lg:pt-25">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[39fr_26fr_34fr_17fr] lg:gap-0">
          <div>
            <Logo className="h-7 w-27 text-logo-rest" />
            <p className="type-body-small mt-2 max-w-72 text-text-secondary">{mission}</p>
            <p className="type-body-small mt-6 flex items-center gap-2.5 text-text-secondary">
              {foundationLinks.map((link, i) => (
                <Fragment key={link.href}>
                  {i > 0 && <Dot />}
                  <Link href={link.href} className="hover:text-accent-default">
                    {link.name}
                  </Link>
                </Fragment>
              ))}
            </p>
          </div>

          <div>
            <h2 className="type-label text-text-muted">SWARM CONNECT</h2>
            <ul className="mt-5 space-y-2">
              {events.map((event) => (
                <li key={event.href + event.start} className="type-body-small">
                  <a href={event.href} className="block text-text-secondary hover:text-accent-default">
                    {event.title}
                  </a>
                  <time dateTime={event.start} className="block text-text-muted">
                    {dateFormat.format(new Date(event.start))}
                  </time>
                </li>
              ))}
              {events.length === 0 && <li className="type-body-small text-text-muted">No upcoming events</li>}
            </ul>
          </div>

          <div>
            <h2 className="type-label text-text-muted">NEWSLETTER</h2>
            <form method="post" action={newsletter.action} className="mt-3 max-w-[15.625rem]">
              <label className="flex h-10 items-center rounded-md border border-line-strong bg-bg-surface pr-3 pl-2">
                <span className="sr-only">Email address</span>
                <input
                  type="email"
                  name="mauticform[email_address]"
                  required
                  placeholder="Your email address"
                  className="type-body-small w-full bg-transparent text-text-primary outline-none placeholder:text-text-muted"
                />
                <button type="submit" aria-label="Subscribe" className="type-body-small text-text-secondary hover:text-accent-default">
                  →
                </button>
              </label>
              <input type="hidden" name="mauticform[formId]" value={newsletter.formId} />
              <input type="hidden" name="mauticform[formName]" value={newsletter.formName} />
              <input type="hidden" name="mauticform[return]" value="" />
              <input type="hidden" name="mauticform[gdpr_accepted]" value="1" />
              <input type="hidden" name="mauticform[i_consent_to_gathering_an]" value="1" />
              <p className="type-body-small mt-3 text-text-muted">
                By subscribing, you agree to receive updates from the Swarm Project.
              </p>
            </form>
          </div>

          <div>
            <h2 className="type-label text-text-muted">COMMUNITY</h2>
            <ul className="mt-5 space-y-4">
              {community.map(({ name, href }) => {
                const Icon = socialIcons[name];
                return (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-body-small flex items-center gap-3.5 text-text-secondary hover:text-accent-default"
                    >
                      <Icon className="size-5" />
                      {name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <p className="type-caption mt-12 flex flex-wrap items-center gap-3.5 text-text-muted lg:pl-[33.62%]">
          <span>Swarm Foundation, {buildYear}</span>
          <Dot />
          <Link href={privacyHref} className="hover:text-accent-default">
            Privacy Policy
          </Link>
          <Dot />
          <span>Hosted on Swarm</span>
        </p>
      </Container>
    </footer>
  );
}
