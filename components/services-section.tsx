"use client"

import { servicesContent } from "@/constant/services"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-secondary/10 bg-white"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
        <Reveal className="max-w-2xl">
          <p className="mb-6 text-[11px] font-normal tracking-[0.28em] text-secondary/40 uppercase sm:text-xs">
            {servicesContent.eyebrow}
          </p>
          <h2 className="font-geometric text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] font-normal tracking-[-0.03em] text-secondary">
            {servicesContent.title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary/55 sm:text-lg">
            {servicesContent.description}
          </p>
        </Reveal>

        <Stagger
          as="ul"
          className="mt-14 grid gap-x-10 gap-y-12 sm:mt-16 sm:grid-cols-2 lg:mt-20"
        >
          {servicesContent.items.map((item, index) => (
            <StaggerItem
              key={item.id}
              as="li"
              className="border-t border-secondary/10 pt-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-geometric text-xl font-normal tracking-[-0.02em] text-secondary">
                  {item.label}
                </h3>
                <span className="font-geometric text-sm tracking-wide text-primary">
                  0{index + 1}
                </span>
              </div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-secondary/55 sm:text-base">
                {item.text}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
