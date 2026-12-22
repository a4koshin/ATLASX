import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { whyAtlasxContent, whyAtlasxReasons } from "@/constant/why-atlasx";

export function WhyAtlasx() {
  return (
    <section className="border-t border-black/6 bg-[#F7FAFF] py-16 md:py-24">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-start lg:gap-16">
          <div>
            <p className="text-sm font-medium text-[#017BFF]">{whyAtlasxContent.eyebrow}</p>
            <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
              {whyAtlasxContent.title}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
              {whyAtlasxContent.description}
            </p>
            <Link
              href={whyAtlasxContent.cta.href}
              className="group mt-6 inline-flex h-[42px] w-fit items-center gap-1 rounded-[4px] bg-[#017BFF] pr-3 pl-4 text-sm font-medium text-white transition-colors hover:bg-[#016AE0]"
            >
              {whyAtlasxContent.cta.label}
              <ChevronRightIcon className="size-4 opacity-70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {whyAtlasxReasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <li
                  key={reason.id}
                  className="rounded-xl border border-black/6 bg-white p-5"
                >
                  <span className="flex size-9 items-center justify-center rounded-[6px] bg-[#017BFF]/8 text-[#017BFF]">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-medium text-[#121715]">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-black/60">{reason.detail}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
