"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion"
import { MenuIcon, XIcon } from "lucide-react"

import { navItems } from "@/constant/nav"
import { appleEase } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const panelVariants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { duration: 0.55, ease: appleEase },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.4, ease: [0.4, 0, 1, 1] as const },
  },
}

const navContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.18 },
  },
}

const navItem = {
  hidden: { opacity: 0, x: 24, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: appleEase },
  },
}

export function Header() {
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  React.useEffect(() => {
    setOpen(false)
  }, [pathname])

  React.useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  const isActive = (url: string) =>
    url === "/" ? pathname === "/" : pathname.startsWith(url)

  return (
    <>
      <motion.header
        className={cn(
          "sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl transition-[box-shadow] duration-500",
          scrolled && "shadow-[0_1px_0_rgba(45,49,139,0.06)]"
        )}
        initial={reduce ? false : { y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: appleEase }}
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

          <nav className="hidden items-center md:flex" aria-label="Primary">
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
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="relative text-secondary hover:bg-primary/10 hover:text-primary"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative size-5">
                <AnimatePresence mode="wait" initial={false}>
                  {open ? (
                    <motion.span
                      key="close"
                      className="absolute inset-0 flex items-center justify-center"
                      initial={reduce ? false : { opacity: 0, rotate: -45, scale: 0.8 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                      transition={{ duration: 0.25, ease: appleEase }}
                    >
                      <XIcon className="size-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      className="absolute inset-0 flex items-center justify-center"
                      initial={reduce ? false : { opacity: 0, rotate: 45, scale: 0.8 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                      transition={{ duration: 0.25, ease: appleEase }}
                    >
                      <MenuIcon className="size-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </Button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[60] md:hidden" id="mobile-nav">
            <motion.button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 bg-secondary/25 backdrop-blur-md"
              variants={reduce ? undefined : backdropVariants}
              initial={reduce ? false : "hidden"}
              animate="visible"
              exit="exit"
              transition={{ duration: 0.35, ease: appleEase }}
              onClick={() => setOpen(false)}
            />

            <motion.aside
              className="absolute inset-y-0 right-0 flex w-[min(100%,22rem)] flex-col bg-white shadow-[-12px_0_40px_rgba(45,49,139,0.08)]"
              variants={reduce ? undefined : panelVariants}
              initial={reduce ? false : "hidden"}
              animate="visible"
              exit="exit"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between border-b border-secondary/10 px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-4">
                <Image
                  src="/logoatlas.jpg"
                  alt="AtlasX"
                  width={1624}
                  height={498}
                  className="h-9 w-auto"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="text-secondary hover:bg-primary/10 hover:text-primary"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <XIcon className="size-5" />
                </Button>
              </div>

              <motion.nav
                className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4"
                aria-label="Mobile"
                variants={reduce ? undefined : navContainer}
                initial={reduce ? false : "hidden"}
                animate="visible"
              >
                {navItems.map((item) => {
                  const active = isActive(item.url)
                  return (
                    <motion.div key={item.id} variants={reduce ? undefined : navItem}>
                      <Link
                        href={item.url}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "font-geometric flex items-center rounded-2xl px-4 py-3.5 text-[17px] tracking-[-0.01em] transition-colors duration-200",
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-secondary hover:bg-primary/5 hover:text-primary"
                        )}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  )
                })}
              </motion.nav>

              <div className="border-t border-secondary/10 px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <Link
                  href="/contact-us"
                  onClick={() => setOpen(false)}
                  className="font-geometric flex h-11 w-full items-center justify-center rounded-full bg-primary text-sm text-white transition-opacity hover:opacity-90"
                >
                  Start a project
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
