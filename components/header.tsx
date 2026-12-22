"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  MenuIcon,
  XIcon,
} from "lucide-react";

import {
  headerBrand,
  headerCta,
  headerNavItems,
  type MegaMenu,
  type NavItem,
} from "@/constant/header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function useScrolled(threshold = 10) {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

function isItemActive(item: NavItem, pathname: string) {
  if (item.menu) {
    return item.menu.columns.some((column) =>
      column.links.some(
        (link) => pathname === link.href || pathname.startsWith(`${link.href}/`),
      ),
    );
  }

  return item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
}

function BrandLogo({ className }: { className?: string }) {
  return (
    <Image
      src={headerBrand.logoSrc}
      alt={headerBrand.logoAlt}
      width={headerBrand.logoWidth}
      height={headerBrand.logoHeight}
      className={cn("h-5 w-auto", className)}
      preload
    />
  );
}

function MegaPanel({
  menu,
  onNavigate,
}: {
  menu: MegaMenu;
  onNavigate: () => void;
}) {
  return (
    <div className="flex w-full overflow-hidden rounded-[20px] bg-white shadow-[0_7px_14px_rgba(0,0,0,0.02),0_26px_26px_rgba(0,0,0,0.02),0_59px_36px_rgba(0,0,0,0.01)]">
      <div
        className={cn(
          "grid flex-1 gap-4 px-6 py-7",
          menu.columns.length === 1 && "grid-cols-1",
          menu.columns.length === 2 && "grid-cols-2",
          menu.columns.length >= 3 && "grid-cols-3",
        )}
      >
        {menu.columns.map((column) => (
          <div key={column.id} className="flex min-w-0 flex-col">
            <p className="px-2 pb-2 text-sm/4 text-black/40">{column.label}</p>
            <ul className="flex flex-col gap-px">
              {column.links.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      onClick={onNavigate}
                      className="group flex items-start gap-2.5 rounded-lg p-2 outline-none transition-colors duration-150 hover:bg-black/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[2px] bg-black/[0.04] text-black/55">
                        <Icon className="size-3.5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-medium leading-[150%] text-[#121715]">
                          {link.label}
                        </span>
                        <span className="mt-0.5 block text-sm/5 text-black/45">
                          {link.description}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="relative hidden w-[273px] shrink-0 overflow-hidden border-l border-black/6 px-6 py-7 lg:block">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle,rgba(18,23,21,0.18)_1px,transparent_1px)] [background-size:11px_11px] [mask-image:linear-gradient(to_bottom,transparent_10%,black_55%,black)]"
        />
        <p className="relative mb-4 text-sm/4 text-black/40">{menu.feature.label}</p>
        <Link
          href={menu.feature.href}
          onClick={onNavigate}
          className="relative block outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
        >
          <span className="relative block h-[132px] overflow-hidden rounded-xl bg-[#017BFF]">
            <Image
              src="/atlas-icon.jpg"
              alt=""
              fill
              sizes="225px"
              className="object-contain p-4"
            />
          </span>
          <span className="mt-3 block text-[15px] font-medium leading-[150%] text-[#121715]">
            {menu.feature.title}
          </span>
          <span className="mt-2 inline-flex items-center gap-1 text-sm/5 font-medium text-[#121715]">
            {menu.feature.cta}
            <ArrowRightIcon className="size-3.5" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </div>
  );
}

function MobileAccordion({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = React.useState(false);
  const contentId = `mobile-${item.id}`;
  const links = item.menu?.columns.flatMap((column) => column.links) ?? [];

  return (
    <div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={contentId}
        onClick={() => setExpanded((value) => !value)}
        className="flex w-full items-center justify-between px-3 py-3 text-[15px]/5 font-medium text-foreground/80 outline-none transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
      >
        {item.label}
        <ChevronDownIcon
          className={cn(
            "size-4 text-foreground/40 transition-transform duration-200",
            expanded && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      <div
        id={contentId}
        className={cn(
          "grid transition-[grid-template-rows] duration-200",
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="pb-2 pl-1">
            {item.menu?.columns.map((column) => (
              <div key={column.id} className="mb-2">
                <p className="px-3 pb-1 text-xs text-black/40">{column.label}</p>
                {column.links.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.id}
                      href={link.href}
                      onClick={onNavigate}
                      className="flex items-start gap-3 rounded-md px-3 py-2.5 outline-none transition-colors hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[2px] bg-black/[0.04] text-black/55">
                        <Icon className="size-3.5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-[#121715]">
                          {link.label}
                        </span>
                        <span className="block text-xs text-black/45">
                          {link.description}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            ))}
            {item.menu ? (
              <Link
                href={item.menu.feature.href}
                onClick={onNavigate}
                className="mt-1 flex items-center gap-1.5 rounded-md px-3 py-2.5 text-sm font-medium text-[#121715] outline-none hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                {item.menu.feature.cta}
                <ArrowRightIcon className="size-3.5" aria-hidden="true" />
              </Link>
            ) : null}
            <span className="sr-only">{links.length} links</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  React.useEffect(() => {
    onClose();
    // Close the drawer after a route change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  React.useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 bg-black/20 transition-opacity duration-200 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden="true"
        onClick={onClose}
        style={{ zIndex: 110 }}
      />

      <div
        role="dialog"
        aria-modal={open}
        aria-label="Navigation menu"
        className={cn(
          "fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white transition-transform duration-200 lg:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
        style={{ zIndex: 120 }}
      >
        <div className="flex h-16 items-center justify-between border-b border-black/6 px-4">
          <Link href="/" aria-label="AtlasX" onClick={onClose}>
            <BrandLogo />
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="inline-flex size-9 items-center justify-center rounded-[4px] border border-black/10 text-[#121715] outline-none hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            <XIcon className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-3">
          {headerNavItems.map((item) =>
            item.menu ? (
              <MobileAccordion key={item.id} item={item} onNavigate={onClose} />
            ) : (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                className="block rounded-md px-3 py-3 text-[15px]/5 font-medium text-foreground/80 outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="border-t border-black/6 p-4">
          <Button
            nativeButton={false}
            render={<Link href={headerCta.href} onClick={onClose} />}
            className="h-10 w-full rounded-[4px] bg-[#017BFF] text-sm font-medium text-white hover:bg-[#016AE0]"
          >
            {headerCta.label}
          </Button>
        </div>
      </div>
    </>
  );
}

export function Header() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeMobile = React.useCallback(() => setMobileOpen(false), []);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  const openDropdown = (id: string) => {
    cancelClose();
    setOpenMenu(id);
  };

  React.useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  React.useEffect(() => {
    if (!openMenu) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openMenu]);

  React.useEffect(() => () => cancelClose(), []);

  const activeMenu = headerNavItems.find((item) => item.id === openMenu)?.menu;

  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[200] -translate-y-16 rounded-[4px] bg-[#017BFF] px-3.5 py-2 text-sm font-medium text-white shadow-lg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "sticky top-0 z-[100] hidden w-full border-b lg:block",
          scrolled
            ? "border-black/6 bg-white/90 backdrop-blur-xl"
            : "border-black/6 bg-white",
        )}
        onMouseLeave={scheduleClose}
      >
        <nav
          aria-label="Main"
          className="site-container relative flex h-16 items-center justify-between"
        >
          <Link
            href={headerBrand.href}
            aria-label={headerBrand.label}
            className="inline-flex shrink-0 items-center outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            onMouseEnter={() => setOpenMenu(null)}
          >
            <BrandLogo />
          </Link>

          <div className="absolute left-1/2 top-0 flex h-16 -translate-x-1/2 items-center">
            <ul className="flex h-16 list-none items-center">
              {headerNavItems.map((item) => {
                const active = isItemActive(item, pathname);
                const expanded = openMenu === item.id;

                if (item.menu) {
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls="header-mega-menu"
                        onMouseEnter={() => openDropdown(item.id)}
                        onClick={() => openDropdown(item.id)}
                        className={cn(
                          "flex h-16 items-center gap-1 px-2.5 text-sm font-medium text-[#121715]/80 outline-none transition-colors hover:text-[#121715] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
                          (active || expanded) && "text-[#121715]",
                        )}
                      >
                        {item.label}
                        <ChevronDownIcon
                          className={cn(
                            "size-4 text-black/35 transition-transform duration-200",
                            expanded && "rotate-180 text-[#121715]",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => setOpenMenu(null)}
                      className={cn(
                        "flex h-16 items-center px-2.5 text-sm font-medium text-[#121715]/80 outline-none transition-colors hover:text-[#121715] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
                        active && "text-[#121715]",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <Button
            nativeButton={false}
            render={<Link href={headerCta.href} />}
            onMouseEnter={() => setOpenMenu(null)}
            className="h-[34px] rounded-[4px] bg-[#017BFF] px-3.5 text-sm font-medium text-white hover:bg-[#016AE0]"
          >
            {headerCta.label}
          </Button>
        </nav>

        <div
          id="header-mega-menu"
          className={cn(
            "absolute inset-x-0 top-full",
            activeMenu ? "pointer-events-auto" : "pointer-events-none",
          )}
          onMouseEnter={cancelClose}
        >
          <div className="site-container pt-1.5">
            <div
              className={cn(
                "w-full max-w-[1024px] transition-[opacity,transform] duration-150",
                activeMenu
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-1 opacity-0",
              )}
            >
              {activeMenu ? (
                <MegaPanel menu={activeMenu} onNavigate={() => setOpenMenu(null)} />
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <header
        className={cn(
          "sticky top-0 z-[100] w-full border-b lg:hidden",
          scrolled
            ? "border-black/6 bg-white/90 backdrop-blur-xl"
            : "border-black/6 bg-white",
        )}
      >
        <nav
          aria-label="Main"
          className="site-container flex h-16 items-center justify-between"
        >
          <Link href={headerBrand.href} aria-label={headerBrand.label}>
            <BrandLogo />
          </Link>

          <div className="flex items-center gap-1.5">
            <Button
              nativeButton={false}
              render={<Link href={headerCta.href} />}
              className="h-8 rounded-[4px] bg-[#017BFF] px-3 text-sm font-medium text-white hover:bg-[#016AE0]"
            >
              {headerCta.label}
            </Button>
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="inline-flex size-9 items-center justify-center rounded-[4px] border border-black/10 text-[#121715] outline-none hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              <MenuIcon className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      <MobileNav open={mobileOpen} onClose={closeMobile} />
    </>
  );
}
