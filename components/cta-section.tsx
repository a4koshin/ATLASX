"use client"

import Link from "next/link"

import { ctaContent } from "@/constant/cta"
import { Stagger, StaggerItem } from "@/components/motion/reveal"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function CtaSection() {
  return (
    <section
      id="contact-us"
      className="scroll-mt-20 border-t border-secondary/10 bg-white"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start px-6 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
        <Stagger className="flex w-full flex-col items-start">
          <StaggerItem>
            <p className="mb-6 text-[11px] font-normal tracking-[0.28em] text-secondary/40 uppercase sm:text-xs">
              {ctaContent.eyebrow}
            </p>
          </StaggerItem>
          <StaggerItem>
            <h2 className="font-geometric max-w-2xl text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] font-normal tracking-[-0.03em] text-secondary">
              {ctaContent.title}
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-secondary/55 sm:text-lg">
              {ctaContent.description}
            </p>
          </StaggerItem>
          <StaggerItem className="mt-10 flex flex-wrap items-center gap-3 sm:mt-12">
            <Link
              href={ctaContent.primary.url}
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full bg-primary px-7 text-sm font-normal text-white shadow-none transition-all duration-300 hover:bg-primary/90 hover:shadow-[0_8px_24px_rgba(1,123,255,0.28)]"
              )}
            >
              {ctaContent.primary.label}
            </Link>
            <a
              href={ctaContent.secondary.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "rounded-full px-5 text-sm font-normal text-secondary/65 transition-colors duration-200 hover:bg-transparent hover:text-primary"
              )}
            >
              {ctaContent.secondary.label}
            </a>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
