import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { AboutHero } from "@/components/about-hero";
import { Cta } from "@/components/cta";
import {
  aboutCompany,
  aboutPaths,
  aboutValues,
} from "@/constant/about";
import { clientsContent } from "@/constant/clients";

export const metadata: Metadata = {
  title: "About AtlasX",
  description:
    "Learn who AtlasX is, how the team works, and the mission behind the software and systems we build.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-transparent">
      <AboutHero
        current="/about"
        eyebrow={aboutCompany.eyebrow}
        title={aboutCompany.title}
        description={aboutCompany.description}
        primaryCta={aboutCompany.primaryCta}
        secondaryCta={aboutCompany.secondaryCta}
      />

      <section className="border-t border-black/6 bg-white py-16 md:py-24">
        <div className="site-container grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
          <div>
            <p className="text-sm font-medium text-[#017BFF]">
              {aboutCompany.storyEyebrow}
            </p>
            <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
              {aboutCompany.storyTitle}
            </h2>
          </div>
          <div className="max-w-2xl space-y-4 text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
            {aboutCompany.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/6 bg-[#F7FAFF] py-16 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#017BFF]">
              {aboutCompany.pathsEyebrow}
            </p>
            <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
              {aboutCompany.pathsTitle}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
              {aboutCompany.pathsDescription}
            </p>
          </div>

          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {aboutPaths.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-xl border border-black/6 bg-white p-5 transition-colors hover:border-[#017BFF]/25"
                  >
                    <span className="flex size-9 items-center justify-center rounded-[6px] bg-[#017BFF]/8 text-[#017BFF]">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="mt-5 text-base font-medium text-[#121715] group-hover:text-[#017BFF]">
                      {item.title}
                    </span>
                    <span className="mt-2 text-sm leading-6 text-black/60">
                      {item.detail}
                    </span>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[#121715] group-hover:text-[#017BFF]">
                      {item.cta}
                      <ChevronRightIcon className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-t border-black/6 bg-white py-16 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#017BFF]">
              {aboutCompany.valuesEyebrow}
            </p>
            <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
              {aboutCompany.valuesTitle}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
              {aboutCompany.valuesDescription}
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

      <section className="border-t border-black/6 bg-[#F7FAFF] py-16 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#017BFF]">
              {aboutCompany.impactEyebrow}
            </p>
            <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
              {aboutCompany.impactTitle}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
              {aboutCompany.impactDescription}
            </p>
          </div>

          <dl className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {clientsContent.activity.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-black/6 bg-white p-5"
              >
                <dt className="text-sm text-black/45">{item.label}</dt>
                <dd className="font-flare mt-3 text-[1.75rem] leading-none tracking-[-0.03em] text-[#017BFF]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Cta />
    </main>
  );
}
