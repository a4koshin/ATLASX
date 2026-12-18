"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, XIcon } from "lucide-react";

import { headerBrand, headerCta, headerNavItems } from "@/constant/header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const splitIndex = headerNavItems.length / 2;
const leftNavItems = headerNavItems.slice(0, splitIndex);
const rightNavItems = headerNavItems.slice(splitIndex);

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
        "rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap text-foreground/70 transition-colors hover:text-foreground",
        isActive && "bg-foreground/5 text-foreground",
        className
      )}
    >
      {label}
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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <div className="pointer-events-auto relative w-fit max-w-full">
        <nav
          aria-label="Primary"
          className="glass-panel flex w-fit max-w-full items-center gap-5 rounded-full px-3 py-2 md:gap-6 md:px-4"
        >
          <div className="hidden items-center gap-5 md:flex">
            {leftNavItems.map((item) => (
              <NavLink key={item.id} href={item.href} label={item.label} />
            ))}
          </div>

          <Link
            href={headerBrand.href}
            aria-label={headerBrand.label}
            className="shrink-0 rounded-full p-1 transition-opacity hover:opacity-80"
          >
            <Image
              src={headerBrand.logoSrc}
              alt={headerBrand.logoAlt}
              width={40}
              height={40}
              className="size-10 rounded-full object-cover"
              priority
            />
          </Link>

          <div className="hidden items-center gap-5 md:flex">
            {rightNavItems.map((item) => (
              <NavLink key={item.id} href={item.href} label={item.label} />
            ))}
          </div>

          <Button
            nativeButton={false}
            render={<Link href={headerCta.href} />}
            className="hidden h-auto shrink-0 rounded-md bg-[#017BFF] px-4 py-[4px] text-sm text-white hover:bg-[#016AE0] md:inline-flex"
          >
            {headerCta.label}
          </Button>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/5 md:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </nav>

        {open ? (
          <div
            id="mobile-nav"
            className="glass-panel mt-2 overflow-hidden rounded-[1.75rem] p-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {headerNavItems.map((item) => (
                <NavLink
                  key={item.id}
                  href={item.href}
                  label={item.label}
                  className="w-full px-4 py-2.5 text-left"
                />
              ))}
              <Button
                nativeButton={false}
                render={<Link href={headerCta.href} />}
                className="mt-2 h-auto w-full rounded-md bg-[#017BFF] px-4 py-[4px] text-white hover:bg-[#016AE0]"
              >
                {headerCta.label}
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
