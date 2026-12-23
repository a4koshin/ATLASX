import type { Metadata } from "next";

import { AboutHero } from "@/components/about-hero";
import { Cta } from "@/components/cta";
import { aboutTeam, aboutTeamGroups } from "@/constant/about";

export const metadata: Metadata = {
  title: "Team | AtlasX",
  description:
    "Meet the AtlasX team behind software, networks, cloud, security, and support.",
};

export default function AboutTeamPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-transparent">
      <AboutHero
        current="/about/team"
        eyebrow={aboutTeam.eyebrow}
        title={aboutTeam.title}
        description={aboutTeam.description}
        primaryCta={aboutTeam.primaryCta}
        secondaryCta={aboutTeam.secondaryCta}
      />

      <section className="border-t border-black/6 bg-white py-16 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#017BFF]">
              {aboutTeam.groupsEyebrow}
            </p>
            <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
              {aboutTeam.groupsTitle}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
              {aboutTeam.groupsDescription}
            </p>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {aboutTeamGroups.map((item) => {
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
