import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { serviceItems, servicesContent } from "@/constant/services";

export function Services() {
  return (
    <section className="border-t border-black/6 bg-white py-16 md:py-24">
      <div className="site-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#017BFF]">{servicesContent.eyebrow}</p>
            <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
              {servicesContent.title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
              {servicesContent.description}
            </p>
          </div>

          <Link
            href={servicesContent.cta.href}
            className="group inline-flex h-[42px] w-fit items-center gap-1 rounded-[4px] bg-[#017BFF] pr-3 pl-4 text-sm font-medium text-white transition-colors hover:bg-[#016AE0]"
          >
            {servicesContent.cta.label}
            <ChevronRightIcon className="size-4 opacity-70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {serviceItems.map((service) => {
            const Icon = service.icon;
            return (
              <li key={service.id}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-xl border border-black/6 bg-[#FAF8F5] p-5 transition-colors hover:border-[#017BFF]/25 hover:bg-white"
                >
                  <span className="flex size-9 items-center justify-center rounded-[6px] bg-white text-[#017BFF] shadow-[0_0_0_1px_rgba(0,0,0,0.04)]">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="mt-5 text-base font-medium text-[#121715] group-hover:text-[#017BFF]">
                    {service.label}
                  </span>
                  <span className="mt-1 text-sm text-black/45">{service.description}</span>
                  <span className="mt-3 text-sm leading-6 text-black/60">{service.detail}</span>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[#121715] group-hover:text-[#017BFF]">
                    Learn more
                    <ChevronRightIcon className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
