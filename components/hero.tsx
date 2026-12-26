import Image from "next/image";
import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { heroBrand, heroContent } from "@/constant/hero";
import { HeroLines, MobileHeroLines } from "@/components/hero-lines";
import { Button } from "@/components/ui/button";

function HeroPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 mx-auto w-full max-w-[38rem] animate-[hero-rise_0.9s_ease-out_0.2s_both] md:mx-0 lg:h-full lg:max-w-none"
    >
      <div className="relative h-full overflow-hidden rounded-[1.15rem] border border-[#C5D2E3] bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.85),0_22px_60px_rgba(15,23,42,0.12)] lg:rounded-none lg:rounded-tl-[1.15rem] lg:border-r-0 lg:border-b-0 lg:[mask-image:linear-gradient(to_bottom,black_0%,black_58%,transparent_100%)]">
        <div className="flex items-center justify-between border-b border-[#D7E1EC] px-4 py-3">
          <div className="flex items-center gap-2">
            <Image
              src={heroBrand.icon.src}
              alt=""
              width={heroBrand.icon.width}
              height={heroBrand.icon.height}
              className="size-6 rounded-[5px] object-cover"
              loading="eager"
            />
            <span className="text-sm font-semibold text-black">AtlasX</span>
          </div>
          <div className="hidden items-center gap-4 text-xs font-medium text-black/45 sm:flex">
            {heroContent.preview.tabs.map((tab, index) => (
              <span key={tab} className={index === 0 ? "text-[#017BFF]" : undefined}>
                {tab}
              </span>
            ))}
          </div>
          <span className="rounded-full bg-[#017BFF]/10 px-2.5 py-1 text-[11px] font-medium text-[#017BFF] sm:hidden">
            {heroContent.preview.title}
          </span>
        </div>

        <div className="grid min-h-[22rem] lg:min-h-full lg:grid-cols-[12rem_1fr]">
          <aside className="hidden border-r border-[#D7E1EC] bg-[#F7FAFF] px-3 py-4 lg:block">
            <ul className="space-y-1">
              {heroContent.preview.nav.map((item, index) => (
                <li
                  key={item}
                  className={
                    index === 0
                      ? "rounded-lg bg-[#017BFF]/10 px-2.5 py-2 text-xs font-medium text-[#017BFF]"
                      : "rounded-lg px-2.5 py-2 text-xs font-medium text-black/55"
                  }
                >
                  {item}
                </li>
              ))}
            </ul>
          </aside>

          <div className="px-4 py-5 sm:px-6">
            <p className="font-mono text-[11px] font-medium tracking-[0.6px] text-[#017BFF] uppercase">
              {heroContent.preview.label}
            </p>
            <p className="mt-2 text-lg font-semibold text-black">{heroContent.preview.heading}</p>
            <p className="mt-1 max-w-md text-sm leading-6 text-black/50">
              {heroContent.preview.summary}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {heroContent.preview.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="min-w-0 rounded-xl border border-black/6 bg-[#F8FBFF] px-3 py-3"
                >
                  <p className="truncate text-[11px] text-black/45">{stat.label}</p>
                  <p className="mt-1 text-base font-semibold text-black">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {heroContent.preview.cards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-black/6 bg-white p-3.5"
                >
                  <div className="mb-3 h-20 rounded-lg bg-[#017BFF]/8" />
                  <p className="text-sm font-medium text-black">{card.title}</p>
                  <p className="mt-1 text-xs leading-5 text-black/45">{card.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[42%] bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,255,255,0.55)_42%,#ffffff_100%)] lg:block"
        />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-transparent pb-16 pt-12 md:pb-20 md:pt-16 lg:min-h-[calc(100svh-4rem)] lg:pb-24 lg:pt-16">
      <HeroLines />
      <div className="site-container relative z-20">
        <div className="max-w-xl animate-[hero-rise_0.8s_ease-out_both] lg:max-w-[34rem]">
          <Link
            href={heroContent.eyebrow.href}
            className="inline-flex items-center gap-1 rounded-full border border-black/8 bg-white px-3 py-1 text-xs font-medium text-black transition-colors hover:border-[#017BFF]/30 hover:text-[#017BFF]"
          >
            {heroContent.eyebrow.label}
            <ChevronRightIcon className="size-3.5" />
          </Link>

          <h1 className="font-flare mt-4 text-[1.85rem] leading-[1.08] tracking-[-0.03em] text-[#121715] md:text-[2.15rem] lg:max-w-[28rem] lg:text-[2.4rem]">
            {heroContent.title}
          </h1>

          <p className="mt-4 max-w-md text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7 lg:max-w-[24rem]">
            {heroContent.description.before}{" "}
            <span className="font-semibold text-black">
              {heroContent.description.highlight}
            </span>{" "}
            {heroContent.description.after}
          </p>

          <div className="mt-6 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <Button
              nativeButton={false}
              render={<Link href={heroContent.primaryCta.href} />}
              className="h-9 rounded-[4px] bg-[#017BFF] px-4 text-xs font-medium text-white hover:bg-[#016AE0]"
            >
              {heroContent.primaryCta.label}
              <ChevronRightIcon className="size-3.5" />
            </Button>
            <Button
              nativeButton={false}
              render={<Link href={heroContent.secondaryCta.href} />}
              variant="outline"
              className="h-9 rounded-[4px] border-black/10 bg-white px-4 text-xs font-medium text-black hover:border-[#017BFF]/30 hover:bg-white hover:text-[#017BFF]"
            >
              {heroContent.secondaryCta.label}
            </Button>
          </div>
        </div>

      </div>

      <div className="site-container relative z-10 mt-12 lg:absolute lg:top-[16.5rem] lg:right-[-5rem] lg:bottom-0 lg:left-[62%] lg:mt-0 lg:w-auto lg:max-w-none lg:px-0 xl:left-[54%] 2xl:left-[54%]">
        <MobileHeroLines />
        <HeroPreview />
      </div>
    </section>
  );
}
