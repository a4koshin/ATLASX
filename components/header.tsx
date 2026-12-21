"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, XIcon } from "lucide-react";

import { headerBrand, headerCta, headerNavItems } from "@/constant/header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function NavLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "rounded-[4px] px-2.5 py-1 text-sm font-medium whitespace-nowrap text-[#121715] transition-colors hover:text-[#017BFF]",
        isActive && "text-[#121715]",
        className
      )}
    >
      {label}
    </Link>
  );
}

function BrandMark({ className }: { className?: string }) {
  return (
    <Link
      href={headerBrand.href}
      aria-label={headerBrand.label}
      className={cn(
        "inline-flex shrink-0 items-center gap-2 transition-opacity hover:opacity-80",
        className
      )}
    >
      <Image
        src={headerBrand.logoSrc}
        alt={headerBrand.logoAlt}
        width={headerBrand.logoWidth}
        height={headerBrand.logoHeight}
        className="h-5 w-auto"
        preload
      />
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#f1f0ee] bg-white">
      <nav
        aria-label="Primary"
        className="site-container relative flex h-16 items-center justify-between"
      >
        <BrandMark />

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center md:flex">
          {headerNavItems.map((item) => (
            <NavLink key={item.id} href={item.href} label={item.label} />
          ))}
        </div>

        <div className="hidden md:flex">
          <Button
            nativeButton={false}
            render={<Link href={headerCta.href} />}
            className="h-[34px] rounded-[4px] bg-[#017BFF] px-3.5 text-sm font-medium text-white hover:bg-[#016AE0]"
          >
            {headerCta.label}
          </Button>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-9 items-center justify-center rounded-[4px] text-[#121715] transition-colors hover:bg-black/5 md:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-[#f1f0ee] bg-white py-3 md:hidden"
        >
          <div className="site-container flex flex-col gap-0.5">
            {headerNavItems.map((item) => (
              <NavLink
                key={item.id}
                href={item.href}
                label={item.label}
                className="w-full px-2 py-2.5 text-left"
              />
            ))}
            <Button
              nativeButton={false}
              render={<Link href={headerCta.href} />}
              className="mt-2 h-10 w-full rounded-[4px] bg-[#017BFF] px-4 text-sm font-medium text-white hover:bg-[#016AE0]"
            >
              {headerCta.label}
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
