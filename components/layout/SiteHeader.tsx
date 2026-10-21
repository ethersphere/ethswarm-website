import Link from "@/components/Link";
import { useRouter } from "next/router";
import { useEffect, useRef } from "react";
import { navigation, type NavGroup, type NavItem } from "@/data/navigation";
import { ChevronDownIcon, ChevronRightIcon, CloseIcon, Logo, MenuIcon, SearchIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { NavLink } from "@/components/layout/NavLink";
import { SearchField } from "@/components/layout/SearchField";
import { cn } from "@/utils/cn";

/*
 * Main navigation, the dark "nav / dark" component (Figma 7363:533, as used on the Release
 * Catalog hi-fi frame 7348:4496): states Default, Hover, Current and <group> open.
 *
 * Built on <details>/<summary>, so every menu opens as soon as the HTML arrives, before
 * (or without) JavaScript — on Swarm the scripts can take ~10 s on a first visit. The
 * `name` attribute keeps only one dropdown open. JavaScript only adds: close on outside
 * click, Escape and page change, and no page scrolling behind the mobile menu.
 *
 * Desktop (lg+): 36px bar. The current section is the white label; the underline follows
 * the pointer (useNavIndicator). A dropdown has no panel of its own: its links sit under
 * the label, over a black band that dims the page. Below lg (no dark design yet): a menu
 * button opens a full-screen panel with collapsible groups.
 */
/** The page belongs to this item (its path, or a page under it). */
function isCurrentItem(item: NavItem, path: string) {
  if (item.external || item.planned) return false;
  const href = item.href.split("#")[0].replace(/\/$/, "");
  return path === href || path.startsWith(`${href}/`);
}

function isCurrentGroup(group: NavGroup, path: string) {
  if (group.href) return isCurrentItem({ name: group.label, description: "", href: group.href }, path);
  return (group.items ?? []).some((item) => isCurrentItem(item, path));
}

/* A dropdown entry ("Menu item", 7458:883): the name only; brighter on hover, and in the action weight when current. */
function DropdownLink({ item, current }: { item: NavItem; current: boolean }) {
  const classes = cn("block py-2 outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-text-primary", current ? "type-action text-text-primary" : "type-nav text-text-secondary hover:text-text-primary");
  if (item.planned) {
    return (
      <span className={cn(classes, "opacity-60")} title="Coming soon">
        {item.name}
      </span>
    );
  }
  if (item.external) {
    return (
      <a href={item.href} className={classes} target="_blank" rel="noopener noreferrer">
        {item.name}
      </a>
    );
  }
  return (
    <Link href={item.href} className={classes} aria-current={current ? "page" : undefined}>
      {item.name}
    </Link>
  );
}

/*
 * The underline follows the pointer (#19, "IMPLEMENTATION — Main nav"): hidden at rest,
 * it appears under the item the pointer is on and slides between items; it also stays under
 * an open dropdown. It never marks the current page: that is the white label.
 */
function useNavIndicator() {
  const listRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const list = listRef.current;
    const bar = barRef.current;
    if (!list || !bar) return;
    const items = () => Array.from(list.children).filter((el): el is HTMLLIElement => el instanceof HTMLLIElement);
    const place = (item: HTMLElement | undefined) => {
      if (!item) {
        bar.style.opacity = "0";
        return;
      }
      // Appearing: jump into place without sliding in from the last item.
      if (bar.style.opacity !== "1") bar.style.transitionProperty = "opacity";
      bar.style.left = `${item.offsetLeft - 8}px`;
      bar.style.width = `${item.offsetWidth + 16}px`;
      bar.style.opacity = "1";
      requestAnimationFrame(() => (bar.style.transitionProperty = ""));
    };
    const open = () => items().find((li) => li.querySelector("details[open]"));
    const onOver = (event: PointerEvent) => place(items().find((li) => li.contains(event.target as Node)));
    const onLeave = () => place(open());
    const onToggle = () => place(items().find((li) => li.matches(":hover")) ?? open());
    list.addEventListener("pointerover", onOver);
    list.addEventListener("pointerleave", onLeave);
    list.addEventListener("toggle", onToggle, true);
    return () => {
      list.removeEventListener("pointerover", onOver);
      list.removeEventListener("pointerleave", onLeave);
      list.removeEventListener("toggle", onToggle, true);
    };
  }, []);
  return { listRef, barRef };
}

export function SiteHeader() {
  const router = useRouter();
  const headerRef = useRef<HTMLElement>(null);
  const { listRef, barRef } = useNavIndicator();
  // The path without the query or fragment, and without a trailing slash.
  const path = router.asPath.split(/[?#]/)[0].replace(/\/$/, "");

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const all = () => Array.from(header.querySelectorAll<HTMLDetailsElement>("details[open]"));
    const closeAll = () => all().forEach((d) => (d.open = false));

    // Outside the header, or on the band that dims the page under an open dropdown
    // (Figma: "click outside to close"), which belongs to the header.
    // Closing a dropdown during a mousedown inside it froze Chrome, so a band click
    // closes it on the next frame, after the event is done.
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!header.contains(target)) closeAll();
      else if (target.closest("[data-nav-dim]")) requestAnimationFrame(closeAll);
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
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-line-default bg-bg-page">
      <Container>
        <div className="flex h-14 items-center lg:h-[35px]">
          <Link href="/" aria-label="Swarm home" className="shrink-0 text-logo-rest hover:text-logo-hover">
            <Logo className="h-[25px] w-24 lg:h-[19px] lg:w-18" />
          </Link>

          {/* Desktop */}
          <nav aria-label="Main" className="relative ml-14 hidden self-stretch lg:block">
            <ul ref={listRef} className="flex h-full items-center gap-7 whitespace-nowrap">
              {navigation.map((group) => {
                const current = isCurrentGroup(group, path);
                const label = cn(
                  "type-nav cursor-pointer list-none transition-colors hover:text-text-primary outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-text-primary",
                  current ? "text-text-primary" : "text-text-secondary",
                );
                return (
                  <li key={group.label} className="relative flex h-full items-center">
                    {group.items ? (
                      <details name="main-nav" className="group">
                        <summary className={cn(label, "group-open:text-text-primary [&::-webkit-details-marker]:hidden")}>
                          {group.label}
                        </summary>
                        <div aria-hidden="true" data-nav-dim className="nav-dim fixed inset-x-0 top-9 h-63" />
                        <ul className="absolute top-full -left-6 flex w-70 flex-col gap-1 px-6 pt-4 pb-18 whitespace-normal">
                          {group.items.map((item) => (
                            <li key={item.name}>
                              <DropdownLink item={item} current={isCurrentItem(item, path)} />
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : (
                      <Link href={group.href!} className={label}>
                        {group.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
            <span
              ref={barRef}
              aria-hidden="true"
              className="nav-indicator pointer-events-none absolute -bottom-px h-px opacity-0 transition-[left,width,opacity] duration-200 ease-out motion-reduce:transition-none"
            />
          </nav>
          <label className="ml-auto hidden w-50 items-center gap-1 py-0.5 pr-3 pl-2 lg:flex">
            <SearchIcon className="size-5 shrink-0 text-text-secondary" />
            <span className="sr-only">Search</span>
            {/* TODO: search scope is not decided yet (see HANDOVER). The field is visual only. */}
            <input
              type="search"
              placeholder="Search"
              className="type-nav w-full bg-transparent text-text-primary outline-none placeholder:text-text-secondary"
            />
          </label>

          {/* Mobile */}
          <details data-mobile-menu className="group/menu ml-auto lg:hidden">
            <summary className="cursor-pointer list-none text-text-primary outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-text-primary [&::-webkit-details-marker]:hidden">
              <span className="sr-only">Menu</span>
              <MenuIcon className="size-6 group-open/menu:hidden" />
              <CloseIcon className="hidden size-6 group-open/menu:block" />
            </summary>
            <div className="fixed inset-x-0 top-14 bottom-0 overflow-y-auto bg-bg-page">
              <div className="px-4 pt-3 pb-24">
                <SearchField className="h-10" />
                <ul className="mt-2">
                  {navigation.map((group) => {
                    const heading = (
                      <span className="type-action min-w-0 flex-1 text-text-primary">{group.label}</span>
                    );
                    return (
                      <li key={group.label} className="border-b border-line-default last:border-b-0">
                        {group.items ? (
                          <details name="mobile-nav" className="group/group">
                            <summary className="flex cursor-pointer list-none items-center gap-4 py-3.5 outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-text-primary [&::-webkit-details-marker]:hidden">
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
