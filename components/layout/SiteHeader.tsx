import Link from "@/components/Link";
import { useRouter } from "next/router";
import { useEffect, useRef } from "react";
import { navigation } from "@/data/navigation";
import { ChevronDownIcon, ChevronRightIcon, CloseIcon, Logo, MenuIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { NavLink } from "@/components/layout/NavLink";
import { SearchField } from "@/components/layout/SearchField";

/*
 * Main navigation, from the Figma "main nav" component and its dropdown states.
 *
 * Built on <details>/<summary>, so every menu opens as soon as the HTML arrives, before
 * (or without) JavaScript — on Swarm the scripts can take ~10 s on a first visit. The
 * `name` attribute keeps only one dropdown open. JavaScript only adds: close on outside
 * click, Escape and page change, and no page scrolling behind the mobile menu.
 *
 * Desktop (lg+): 56px bar; each dropdown's list sits under its own label, on a full-width
 * white panel. Below lg: a menu button opens a full-screen panel with collapsible groups.
 */
export function SiteHeader() {
  const router = useRouter();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const all = () => Array.from(header.querySelectorAll<HTMLDetailsElement>("details[open]"));
    const closeAll = () => all().forEach((d) => (d.open = false));

    const onClick = (event: MouseEvent) => {
      if (!header.contains(event.target as Node)) closeAll();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAll();
    };
    // The mobile menu covers the page: stop the page scrolling behind it.
    const onToggle = () => {
      const mobileOpen = header.querySelector<HTMLDetailsElement>("details[data-mobile-menu]")?.open;
      document.body.style.overflow = mobileOpen ? "hidden" : "";
    };

    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    header.addEventListener("toggle", onToggle, true);
    router.events.on("routeChangeStart", closeAll);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
      header.removeEventListener("toggle", onToggle, true);
      router.events.off("routeChangeStart", closeAll);
      document.body.style.overflow = "";
    };
  }, [router.events]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-line-default bg-bg-surface">
      <Container>
        <div className="flex h-14 items-center">
          <Link href="/" aria-label="Swarm home" className="shrink-0 text-logo-rest hover:text-logo-hover">
            <Logo className="h-[25px] w-24" />
          </Link>

          {/* Desktop */}
          <nav aria-label="Main" className="mr-8 ml-8 hidden self-stretch lg:block xl:ml-10">
            <ul className="flex h-full items-center gap-7 whitespace-nowrap xl:gap-10">
              {navigation.map((group) => (
                <li key={group.label} className="relative flex h-full items-center">
                  {group.items ? (
                    <details name="main-nav" className="group">
                      <summary className="type-body-small cursor-pointer list-none text-text-primary group-open:font-medium hover:text-accent-default [&::-webkit-details-marker]:hidden">
                        {group.label}
                      </summary>
                      {/* The list sits under its label; the shadow paints the full-width panel behind it. */}
                      <div className="absolute top-full left-0 w-90 bg-bg-surface pt-8 pb-4 [box-shadow:0_0_0_100vmax_var(--color-bg-surface),0_1px_0_100vmax_var(--color-line-default)] [clip-path:inset(0_-100vmax_-1px_-100vmax)]">
                        <p className="type-body-small whitespace-normal text-text-muted">{group.description}</p>
                        <ul className="mt-2 whitespace-normal">
                          {group.items.map((item) => (
                            <li key={item.name} className="border-b border-line-default last:border-b-0">
                              <NavLink item={item} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  ) : (
                    <Link href={group.href!} className="type-body-small text-text-primary hover:text-accent-default">
                      {group.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <SearchField className="ml-auto hidden h-8 w-full max-w-[26.3125rem] min-w-40 lg:flex" />

          {/* Mobile */}
          <details data-mobile-menu className="group/menu ml-auto lg:hidden">
            <summary className="cursor-pointer list-none text-text-primary [&::-webkit-details-marker]:hidden">
              <span className="sr-only">Menu</span>
              <MenuIcon className="size-6 group-open/menu:hidden" />
              <CloseIcon className="hidden size-6 group-open/menu:block" />
            </summary>
            <div className="fixed inset-x-0 top-14 bottom-0 overflow-y-auto bg-bg-surface">
              <div className="px-4 pt-3 pb-24">
                <SearchField className="h-10" />
                <ul className="mt-2">
                  {navigation.map((group) => {
                    const heading = (
                      <span className="min-w-0 flex-1">
                        <span className="type-action block text-text-primary">{group.label}</span>
                        <span className="type-body-small block text-text-secondary">{group.description}</span>
                      </span>
                    );
                    return (
                      <li key={group.label} className="border-b border-line-default last:border-b-0">
                        {group.items ? (
                          <details name="mobile-nav" className="group/group">
                            <summary className="flex cursor-pointer list-none items-center gap-4 py-3.5 [&::-webkit-details-marker]:hidden">
                              {heading}
                              <ChevronDownIcon className="size-4 text-text-muted group-open/group:rotate-180" />
                            </summary>
                            <ul className="mb-3 rounded-lg bg-bg-page px-3">
                              {group.items.map((item) => (
                                <li key={item.name} className="border-b border-line-default last:border-b-0">
                                  <NavLink item={item} />
                                </li>
                              ))}
                            </ul>
                          </details>
                        ) : (
                          <Link href={group.href!} className="flex items-center gap-4 py-3.5">
                            {heading}
                            <ChevronRightIcon className="size-4 text-text-muted" />
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
