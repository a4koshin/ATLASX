import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { ctaContent } from "@/constant/cta";

export function Cta() {
  return (
    <section className="border-t border-black/6 bg-[#F7FAFF] py-16 md:py-24">
      <div className="site-container">
        <div className="rounded-2xl border border-black/6 bg-white px-6 py-10 md:px-10 md:py-12">
          <p className="text-sm font-medium text-[#017BFF]">{ctaContent.eyebrow}</p>
          <h2 className="font-flare mt-3 max-w-2xl text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
            {ctaContent.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
            {ctaContent.description}
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Link
              href={ctaContent.primary.href}
              className="group inline-flex h-[42px] w-fit items-center gap-1 rounded-[4px] bg-[#017BFF] pr-3 pl-4 text-sm font-medium text-white transition-colors hover:bg-[#016AE0]"
            >
              {ctaContent.primary.label}
              <ChevronRightIcon className="size-4 opacity-70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
            <Link
              href={ctaContent.secondary.href}
              className="inline-flex h-[42px] w-fit items-center rounded-[4px] border border-black/10 bg-white px-4 text-sm font-medium text-[#121715] transition-colors hover:border-[#017BFF]/30 hover:text-[#017BFF]"
            >
              {ctaContent.secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
