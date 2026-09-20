"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"

import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { footerContent } from "@/constant/footer"
import { navItems } from "@/constant/nav"
import { appleEase } from "@/lib/motion"

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

const socialIcons = {
  x: XIcon,
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
} as const

export function Footer() {
  const reduce = useReducedMotion()

  return (
    <footer className="relative w-full overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgb(1_123_255/0.04),transparent_55%)]"
      />

      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-col gap-5 px-6 pt-12 sm:px-8 sm:pt-16 md:flex-row md:items-center md:justify-between lg:px-10">
        <Reveal>
          <Link
            href="/"
            aria-label="AtlasX home"
            className="inline-block shrink-0 self-start transition-opacity duration-300 hover:opacity-80"
          >
            <Image
              src="/logoatlas-wordmark.png"
              alt="AtlasX"
              width={4761}
              height={825}
              className="h-8 w-auto object-contain object-left sm:h-9"
            />
          </Link>
        </Reveal>

        <nav aria-label="Footer">
          <Stagger
            fast
            className="flex flex-wrap items-center gap-2 md:justify-end"
          >
            {navItems.map((item) => (
              <StaggerItem key={item.id}>
                <Link
                  href={item.url}
                  className="inline-block rounded-full border border-[#E8EAF0] bg-white/80 px-4 py-2 text-[13px] font-normal text-[#6B7280] backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:text-primary hover:shadow-[0_4px_16px_rgb(1_123_255/0.1)]"
                >
                  {item.name}
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </nav>
      </div>

      <div className="relative z-0 mt-6 w-full sm:mt-8" aria-hidden>
        <div className="pointer-events-none relative flex w-full items-center justify-center overflow-hidden py-2 sm:py-4">
          <motion.div
            className="footer-watermark h-auto w-[110%] max-w-none sm:w-full"
            style={{ aspectRatio: "4761 / 825" }}
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease: appleEase }}
          />
          <div className="absolute inset-y-0 left-0 w-16 bg-linear-to-r from-white to-transparent sm:w-24 md:w-32" />
          <div className="absolute inset-y-0 right-0 w-16 bg-linear-to-l from-white to-transparent sm:w-24 md:w-32" />
          <div className="absolute inset-x-0 top-0 h-10 bg-linear-to-b from-white to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-white to-transparent sm:h-16" />
        </div>

        <Reveal className="relative z-10 mx-auto -mt-6 flex w-full max-w-6xl flex-col gap-4 px-6 pb-10 sm:-mt-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:pb-12 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-normal tracking-wide text-[#A1A1AA]">
            <span>{footerContent.copyright}</span>
            {footerContent.legal.map((item) => (
              <Link
                key={item.name}
                href={item.url}
                className="transition-colors duration-200 hover:text-primary"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            {footerContent.social.map((item) => {
              const Icon = socialIcons[item.id]
              return (
                <a
                  key={item.id}
                  href={item.url}
                  aria-label={item.label}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-[#E8EAF0] bg-white text-[#6B7280] transition-all duration-300 hover:border-primary/40 hover:text-primary hover:shadow-[0_4px_16px_rgb(1_123_255/0.12)]"
                >
                  <Icon className="size-3.5" />
                </a>
              )
            })}
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
