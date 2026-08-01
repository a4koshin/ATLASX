import Link from "next/link";

import { AboutSection } from "@/components/about-section";
import { CtaSection } from "@/components/cta-section";
import { HeroMorphPhoneIllustration } from "@/components/hero-morph-phone";
import { PortfolioSection } from "@/components/portfolio-section";
import { ServicesSection } from "@/components/services-section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <main className="flex-1 bg-white">
      <section className="relative flex min-h-[calc(100vh-3.5rem)] items-center overflow-hidden bg-white">
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-14 px-6 py-20 sm:gap-16 sm:px-8 sm:py-24 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-10 lg:py-28">
          <div className="flex w-full max-w-xl flex-col items-start lg:max-w-lg">
            <p className="hero-fade-up mb-8 text-[11px] font-normal tracking-[0.28em] text-secondary/40 uppercase sm:text-xs">
              AtlasX
            </p>

            <h1 className="hero-fade-up-delay flex flex-wrap items-end gap-x-3 gap-y-1 sm:gap-x-4">
              <span className="hero-sketch-drift font-sketch text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] font-normal text-neutral-300">
                Your Vision,
              </span>
              <span className="font-geometric text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.9] font-normal tracking-[-0.04em] text-primary">
                Engineered.
              </span>
            </h1>

            <p className="hero-fade-up-delay-2 mt-8 max-w-sm text-base leading-relaxed text-secondary/55 sm:text-lg">
              From rough concept to production-ready product — designed,
              engineered, and shipped.
            </p>

            <div className="hero-fade-up-delay-2 mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/contact-us"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "rounded-full bg-primary px-7 text-sm font-normal text-white shadow-none transition-all duration-300 hover:bg-primary/90 hover:shadow-[0_8px_24px_rgba(1,123,255,0.28)]"
                )}
              >
                Start a project
              </Link>
              <Link
                href="/portfolio"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "lg" }),
                  "rounded-full px-5 text-sm font-normal text-secondary/65 transition-colors duration-200 hover:bg-transparent hover:text-primary"
                )}
              >
                View portfolio
              </Link>
            </div>
          </div>

          <div className="hero-fade-up-delay relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:mx-0 lg:max-w-[420px]">
            <HeroMorphPhoneIllustration className="h-auto w-full" />
          </div>
        </div>
      </section>

      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <CtaSection />
    </main>
  );
}
