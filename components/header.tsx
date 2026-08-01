"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon } from "lucide-react"

import { navItems } from "@/constant/nav"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isActive = (url: string) =>
    url === "/" ? pathname === "/" : pathname.startsWith(url)

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-white transition-[box-shadow] duration-300",
        scrolled && "shadow-[0_1px_0_rgba(45,49,139,0.06)]"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center transition-opacity duration-200 hover:opacity-90"
          aria-label="AtlasX home"
        >
          <Image
            src="/logoatlas.jpg"
            alt="AtlasX"
            width={1624}
            height={498}
            priority
            className="h-9 w-auto"
          />
        </Link>

        <nav
          className="hidden items-center md:flex"
          aria-label="Primary"
        >
          {navItems.map((item, index) => (
            <React.Fragment key={item.id}>
              {index > 0 && (
                <span
                  aria-hidden
                  className="mx-3 h-4 w-px shrink-0 bg-[#D1D5E8] sm:mx-4"
                />
              )}
              <Link
                href={item.url}
                className={cn(
                  "font-geometric text-[15px] font-normal tracking-[-0.01em] transition-colors duration-200",
                  isActive(item.url)
                    ? "text-primary"
                    : "text-secondary hover:text-primary"
                )}
              >
                {item.name}
              </Link>
            </React.Fragment>
          ))}
        </nav>

        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="text-secondary hover:bg-primary/10 hover:text-primary"
                  aria-label="Open menu"
                />
              }
            >
              <MenuIcon className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(100%,20rem)] border-l border-secondary/10 bg-white"
            >
              <SheetHeader className="border-b border-secondary/10 pb-4">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <Image
                  src="/logoatlas.jpg"
                  alt="AtlasX"
                  width={1624}
                  height={498}
                  className="h-9 w-auto"
                />
              </SheetHeader>
              <nav className="mt-2 flex flex-col gap-1 px-2" aria-label="Mobile">
                {navItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.url}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-3 text-base font-normal transition-colors duration-200",
                      isActive(item.url)
                        ? "bg-primary/10 text-primary"
                        : "text-secondary hover:bg-primary/5 hover:text-primary"
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
