"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"

import { heroContent } from "@/constant/hero"
import { appleEase, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

const item = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.05, ease: appleEase },
  },
}

const visual = {
  hidden: { opacity: 0, y: 40, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1.35, ease: appleEase, delay: 0.15 },
  },
}

export function HeroSection() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgb(1_123_255/0.07),transparent_50%),radial-gradient(ellipse_at_85%_15%,rgb(45_49_139/0.04),transparent_42%)]"
      />

      {/* Centered stack: brand → headline → sub → CTAs → proof */}
      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-6 pt-16 pb-2 text-center sm:px-8 sm:pt-20 lg:pt-24">
        <motion.div
          className="flex w-full flex-col items-center"
          variants={reduce ? undefined : staggerContainer}
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "visible"}
        >
          <motion.h1
            variants={reduce ? undefined : item}
            className="font-geometric flex flex-col items-center"
          >
            <span className="text-[clamp(2.6rem,6.5vw,4rem)] leading-none font-normal tracking-[-0.045em] text-secondary">
              {heroContent.brand}
            </span>
            <span className="mt-4 max-w-3xl text-[clamp(1.25rem,2.8vw,1.85rem)] leading-tight font-normal tracking-[-0.03em] text-secondary sm:mt-5">
              <span className="block">{heroContent.titleLine1}</span>
              <span className="mt-0.5 block text-primary">
                {heroContent.titleLine2}
              </span>
            </span>
          </motion.h1>

          <motion.p
            variants={reduce ? undefined : item}
            className="mt-5 max-w-lg text-[15px] leading-relaxed text-secondary/50 sm:mt-6 sm:text-base"
          >
            {heroContent.description}
          </motion.p>

          <motion.div
            variants={reduce ? undefined : item}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href={heroContent.secondary.url}
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full border-0 bg-[#EEF0F7] px-7 text-sm font-normal text-secondary shadow-none transition-all duration-300 hover:bg-[#E4E7F2] hover:text-secondary"
              )}
            >
              {heroContent.secondary.label}
            </Link>
            <Link
              href={heroContent.primary.url}
              className={cn(
                buttonVariants({ size: "lg" }),
                "group rounded-full bg-primary px-7 text-sm font-normal text-white shadow-[0_14px_36px_rgba(1,123,255,0.38)] transition-all duration-300 hover:bg-primary/90 hover:shadow-[0_18px_44px_rgba(1,123,255,0.48)]"
              )}
            >
              {heroContent.primary.label}
              <ArrowRightIcon className="ml-1.5 size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <motion.ul
            variants={reduce ? undefined : item}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:mt-12 sm:gap-x-12"
            aria-label="Capabilities"
          >
            {heroContent.proof.map((label) => (
              <li
                key={label}
                className="font-geometric text-[13px] tracking-[-0.01em] text-secondary/30 sm:text-sm"
              >
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      {/* Full-bleed visual, soft-blended into white */}
      <motion.div
        className="relative mt-4 w-full sm:mt-6"
        variants={reduce ? undefined : visual}
        initial={reduce ? false : "hidden"}
        animate={reduce ? undefined : "visible"}
      >
        <div className="relative aspect-1672/941 w-full overflow-hidden">
          <motion.div
            className="absolute inset-0"
            animate={
              reduce
                ? undefined
                : {
                    y: [0, -8, 0],
                  }
            }
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/hero.png"
              alt="AtlasX product engineering visualization"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-white via-white/75 to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-white via-white/85 to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-linear-to-r from-white to-transparent sm:w-20 lg:w-28"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-white to-transparent sm:w-20 lg:w-28"
          />
        </div>
      </motion.div>
    </section>
  )
}
