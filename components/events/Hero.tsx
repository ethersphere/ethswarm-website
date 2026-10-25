import { Container } from "@/components/layout/Container";

/*
 * The Events hero: the frame's "Image Placeholder" (events_wireframe 4351:8419) filled with an
 * artwork of Andrea's not used elsewhere on the site (Gasper, 22 Oct), set like the other
 * story pages' heroes (Access): the artwork sized to the hero, a fade under the menu and one
 * at the foot, and the tapering rule closing it. The artwork's own black leaves the text side clear.
 */
export function Hero() {
  return (
    <section data-hero className="relative min-h-[810px] overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="art-events-hero absolute inset-0 bg-cover bg-center bg-no-repeat" />
        <div className="fade-from-top absolute inset-x-0 top-0 h-45" />
        <div className="fade-from-bottom absolute inset-x-0 bottom-0 h-45" />
      </div>
      <Container className="relative pt-24 pb-20 sm:pt-60">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-text-secondary">Events</p>
          <h1 className="type-h1 mt-2 text-text-primary">Where the network meets</h1>
          <p className="type-body mt-8 text-text-secondary">
            Monthly community calls, annual summit, conference appearances, workshops, and hackathons. Online and in person — all in one place.
          </p>
        </div>
      </Container>
      <div aria-hidden="true" className="horizon-rule absolute right-0 bottom-0 left-[max(0px,calc(50%-440px))]" />
    </section>
  );
}
