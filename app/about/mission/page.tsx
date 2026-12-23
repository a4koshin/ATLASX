import type { Metadata } from "next";

import { AboutHero } from "@/components/about-hero";
import { Cta } from "@/components/cta";
import { aboutMission, aboutValues } from "@/constant/about";

export const metadata: Metadata = {
  title: "Mission | AtlasX",
  description:
    "Read the AtlasX mission, vision, and the standards behind the systems we build.",
};

export default function AboutMissionPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-transparent">
      <AboutHero
        current="/about/mission"
        eyebrow={aboutMission.eyebrow}
        title={aboutMission.title}
        description={aboutMission.description}
        primaryCta={aboutMission.primaryCta}
        secondaryCta={aboutMission.secondaryCta}
      />

      <section className="border-t border-black/6 bg-white py-16 md:py-24">
        <div className="site-container grid gap-3 md:grid-cols-2">
          <article className="rounded-xl border border-black/6 bg-[#FAF8F5] p-6 md:p-8">
            <h2 className="text-sm font-medium text-[#017BFF]">
              {aboutMission.missionTitle}
            </h2>
            <p className="font-flare mt-4 text-[1.5rem] leading-[1.2] tracking-[-0.03em] text-[#121715] md:text-[1.75rem]">
              {aboutMission.mission}
            </p>
          </article>
          <article className="rounded-xl border border-black/6 bg-[#F7FAFF] p-6 md:p-8">
            <h2 className="text-sm font-medium text-[#017BFF]">
              {aboutMission.visionTitle}
            </h2>
            <p className="font-flare mt-4 text-[1.5rem] leading-[1.2] tracking-[-0.03em] text-[#121715] md:text-[1.75rem]">
              {aboutMission.vision}
            </p>
          </article>
        </div>
      </section>

      <section className="border-t border-black/6 bg-white py-16 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#017BFF]">
              {aboutMission.valuesEyebrow}
            </p>
            <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
              {aboutMission.valuesTitle}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
              {aboutMission.valuesDescription}
            </p>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {aboutValues.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.id}
                  className="rounded-xl border border-black/6 bg-[#FAF8F5] p-5"
                >
                  <span className="flex size-9 items-center justify-center rounded-[6px] bg-white text-[#017BFF] shadow-[0_0_0_1px_rgba(0,0,0,0.04)]">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-medium text-[#121715]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-black/60">{item.detail}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Cta />
    </main>
  );
}
