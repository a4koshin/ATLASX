import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { serviceItems } from "@/constant/services";
import { cn } from "@/lib/utils";

type ServiceHeroProps = {
  current?: string;
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

export function ServiceHero({
  current,
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}: ServiceHeroProps) {
  return (
    <section className="bg-transparent pt-12 pb-16 md:pt-16 md:pb-20">
      <div className="site-container">
        <nav aria-label="Services" className="flex flex-wrap gap-2">
          <Link
            href="/services"
            aria-current={current === "/services" ? "page" : undefined}
            className={cn(
              "inline-flex h-8 items-center rounded-[4px] border px-3 text-sm font-medium transition-colors",
              current === "/services"
                ? "border-[#017BFF]/20 bg-[#017BFF]/8 text-[#017BFF]"
                : "border-black/8 bg-white text-[#121715] hover:border-[#017BFF]/30 hover:text-[#017BFF]",
            )}
          >
            All services
          </Link>
          {serviceItems.map((item) => {
            const active = item.href === current;

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-8 items-center rounded-[4px] border px-3 text-sm font-medium transition-colors",
                  active
                    ? "border-[#017BFF]/20 bg-[#017BFF]/8 text-[#017BFF]"
                    : "border-black/8 bg-white text-[#121715] hover:border-[#017BFF]/30 hover:text-[#017BFF]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <p className="mt-8 text-sm font-medium text-[#017BFF]">{eyebrow}</p>
        <h1 className="font-flare mt-3 max-w-3xl text-[1.85rem] leading-[1.08] tracking-[-0.03em] text-[#121715] md:text-[2.4rem]">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
          {description}
        </p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <Link
            href={primaryCta.href}
            className="group inline-flex h-[42px] w-fit items-center gap-1 rounded-[4px] bg-[#017BFF] pr-3 pl-4 text-sm font-medium text-white transition-colors hover:bg-[#016AE0]"
          >
            {primaryCta.label}
            <ChevronRightIcon className="size-4 opacity-70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </Link>
          <Link
            href={secondaryCta.href}
            className="inline-flex h-[42px] w-fit items-center rounded-[4px] border border-black/10 bg-white px-4 text-sm font-medium text-[#121715] transition-colors hover:border-[#017BFF]/30 hover:text-[#017BFF]"
          >
            {secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
