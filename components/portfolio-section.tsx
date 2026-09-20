"use client"

import { portfolioContent } from "@/constant/portfolio"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

export function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-t border-secondary/10 bg-white"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
        <Reveal className="max-w-2xl">
          <p className="mb-6 text-[11px] font-normal tracking-[0.28em] text-secondary/40 uppercase sm:text-xs">
            {portfolioContent.eyebrow}
          </p>
          <h2 className="font-geometric text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] font-normal tracking-[-0.03em] text-secondary">
            {portfolioContent.title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary/55 sm:text-lg">
            {portfolioContent.description}
          </p>
        </Reveal>

        <Stagger
          as="ul"
          className="mt-14 divide-y divide-secondary/10 border-y border-secondary/10 sm:mt-16 lg:mt-20"
          fast
        >
          {portfolioContent.items.map((item, index) => (
            <StaggerItem
              key={item.id}
              as="li"
              className="grid gap-3 py-8 sm:grid-cols-[7rem_1fr_1.2fr] sm:items-baseline sm:gap-8 lg:gap-12"
            >
              <span className="font-geometric text-sm tracking-wide text-primary">
                0{index + 1}
              </span>
              <div>
                <h3 className="font-geometric text-xl font-normal tracking-[-0.02em] text-secondary">
                  {item.label}
                </h3>
                <p className="mt-1 text-sm text-primary">{item.category}</p>
              </div>
              <p className="text-sm leading-relaxed text-secondary/55 sm:text-base">
                {item.text}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
