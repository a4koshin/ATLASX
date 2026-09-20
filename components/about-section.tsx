"use client"

import { aboutContent } from "@/constant/about"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

export function AboutSection() {
  return (
    <section
      id="about-us"
      className="scroll-mt-20 border-t border-secondary/10 bg-white"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-10 lg:py-32">
        <Reveal className="flex flex-col items-start">
          <p className="mb-6 text-[11px] font-normal tracking-[0.28em] text-secondary/40 uppercase sm:text-xs">
            {aboutContent.eyebrow}
          </p>
          <h2 className="font-geometric max-w-lg text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] font-normal tracking-[-0.03em] text-secondary">
            {aboutContent.title}
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-secondary/55 sm:text-lg">
            {aboutContent.description}
          </p>
        </Reveal>

        <Stagger as="ul" className="flex flex-col justify-center gap-10 lg:gap-12">
          {aboutContent.points.map((point, index) => (
            <StaggerItem key={point.id} as="li" className="flex gap-5">
              <span className="font-geometric w-8 shrink-0 pt-1 text-sm tracking-wide text-primary">
                0{index + 1}
              </span>
              <div>
                <h3 className="font-geometric text-lg font-normal tracking-[-0.02em] text-secondary">
                  {point.label}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-secondary/55 sm:text-base">
                  {point.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
