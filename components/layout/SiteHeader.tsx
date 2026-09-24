import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/navigation";
import { ChevronDownIcon, ChevronRightIcon, CloseIcon, Logo, MenuIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { NavLink } from "@/components/layout/NavLink";
import { SearchField } from "@/components/layout/SearchField";
import { cn } from "@/utils/cn";

/*
 * Main navigation, from the Figma "main nav" component and its dropdown states.
 * Desktop (lg+): a 56px bar; groups open a full-width panel whose list lines up
 * under the group's label. Below lg: a menu button opens a full-screen panel
 * with collapsible groups.
 */
export function SiteHeader() {
  const router = useRouter();
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [listOffset, setListOffset] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  // Close everything on navigation.
  useEffect(() => {
    const close = () => {
      setOpenGroup(null);
      setMobileOpen(false);
    };
    router.events.on("routeChangeStart", close);
    return () => router.events.off("routeChangeStart", close);
  }, [router.events]);

  // Escape and clicks outside close the desktop panel.
  useEffect(() => {
    if (!openGroup) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpenGroup(null);
    const onClick = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [openGroup]);

  // The mobile panel covers the page; stop the page scrolling behind it.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function toggleGroup(label: string, trigger: HTMLElement) {
    const barLeft = barRef.current?.getBoundingClientRect().left ?? 0;
    setListOffset(trigger.getBoundingClientRect().left - barLeft);
    setOpenGroup((current) => (current === label ? null : label));
  }

  const activeGroup = navigation.find((group) => group.label === openGroup);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-border bg-surface">
      <Container>
        <div ref={barRef} className="flex h-14 items-center">
          <Link href="/" aria-label="Swarm home" className="shrink-0 text-text-primary">
            <Logo className="h-[25px] w-24" />
          </Link>

          {/* Desktop */}
          <nav aria-label="Main" className="ml-8 hidden lg:block xl:ml-10">
            <ul className="flex items-center gap-7 whitespace-nowrap xl:gap-10">
              {navigation.map((group) => (
                <li key={group.label}>
                  {group.items ? (
                    <button
                      type="button"
                      aria-expanded={openGroup === group.label}
                      aria-controls="nav-panel"
                      onClick={(event) => toggleGroup(group.label, event.currentTarget)}
                      className={cn(
                        "type-body-small text-text-primary hover:text-accent",
                        openGroup === group.label && "font-medium",
                      )}
                    >
                      {group.label}
                    </button>
                  ) : (
                    <Link href={group.href!} className="type-body-small text-text-primary hover:text-accent">
                      {group.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <SearchField className="ml-auto hidden h-8 w-full max-w-[26.3125rem] min-w-40 lg:ml-8 lg:flex" />

          {/* Mobile */}
          <button
            type="button"
            className="ml-auto text-text-primary lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </Container>

      {/* Desktop dropdown panel */}
      {activeGroup?.items && (
        <div id="nav-panel" className="absolute inset-x-0 top-full hidden border-b border-border bg-surface shadow-sm lg:block">
          <Container>
            <div className="w-90 pt-8 pb-4" style={{ marginLeft: listOffset }}>
              <p className="type-body-small text-text-muted">{activeGroup.description}</p>
              <ul className="mt-2">
                {activeGroup.items.map((item) => (
                  <li key={item.name} className="border-b border-border last:border-b-0">
                    <NavLink item={item} onNavigate={() => setOpenGroup(null)} />
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </div>
      )}

      {/* Mobile panel */}
      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 top-14 bottom-0 overflow-y-auto bg-surface lg:hidden">
          <div className="px-4 pt-3 pb-24">
            <SearchField className="h-10" />
            <ul className="mt-2">
              {navigation.map((group) => {
                const expanded = mobileGroup === group.label;
                const heading = (
                  <>
                    <span className="min-w-0 flex-1">
                      <span className="type-card-title block text-text-primary">{group.label}</span>
                      <span className="type-body-small block text-text-secondary">{group.description}</span>
                    </span>
                    {group.items ? (
                      <ChevronDownIcon className={cn("size-4 text-text-muted", expanded && "rotate-180")} />
                    ) : (
                      <ChevronRightIcon className="size-4 text-text-muted" />
                    )}
                  </>
                );
                return (
                  <li key={group.label} className="border-b border-border last:border-b-0">
                    {group.items ? (
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setMobileGroup(expanded ? null : group.label)}
                        className="flex w-full items-center gap-4 py-3.5 text-left"
                      >
                        {heading}
                      </button>
                    ) : (
                      <Link href={group.href!} className="flex items-center gap-4 py-3.5">
                        {heading}
                      </Link>
                    )}
                    {expanded && group.items && (
                      <ul className="mb-3 rounded-lg bg-page-bg px-3">
                        {group.items.map((item) => (
                          <li key={item.name} className="border-b border-border last:border-b-0">
                            <NavLink item={item} onNavigate={() => setMobileOpen(false)} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
