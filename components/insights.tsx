import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { insightItems, insightsContent } from "@/constant/insights";

export function Insights() {
  return (
    <section className="border-t border-black/6 bg-white py-16 md:py-24">
      <div className="site-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#017BFF]">{insightsContent.eyebrow}</p>
            <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
              {insightsContent.title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
              {insightsContent.description}
            </p>
          </div>

          <Link
            href={insightsContent.cta.href}
            className="group inline-flex h-[42px] w-fit items-center gap-1 rounded-[4px] bg-[#017BFF] pr-3 pl-4 text-sm font-medium text-white transition-colors hover:bg-[#016AE0]"
          >
            {insightsContent.cta.label}
            <ChevronRightIcon className="size-4 opacity-70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-3 lg:grid-cols-3">
          {insightItems.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-xl border border-black/6 bg-[#FAF8F5] p-5 transition-colors hover:border-[#017BFF]/25 hover:bg-white"
              >
                <span className="text-sm font-medium text-[#017BFF]">{item.topic}</span>
                <span className="mt-3 text-lg font-medium text-[#121715] group-hover:text-[#017BFF]">
                  {item.title}
                </span>
                <span className="mt-2 text-sm leading-6 text-black/60">{item.detail}</span>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[#121715] group-hover:text-[#017BFF]">
                  Read more
                  <ChevronRightIcon className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
