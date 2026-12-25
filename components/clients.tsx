import Image from "next/image";
import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { clientLogos, clientsContent } from "@/constant/clients";

export function Clients() {
  return (
    <section className="relative z-20 border-t border-black/6 bg-white">
      <div className="site-container">
        <div className="flex flex-col lg:flex-row">
          <div className="flex flex-col justify-between gap-10 border-b border-black/6 py-8 lg:w-1/3 lg:shrink-0 lg:border-r lg:border-b-0 lg:py-10 lg:pr-8">
            <h2 className="max-w-[19rem] text-2xl leading-7 font-medium text-black/60">
              {clientsContent.heading}
            </h2>
            <Link
              href={clientsContent.cta.href}
              className="group inline-flex h-[42px] w-fit items-center gap-1 rounded-[4px] bg-[#121715] pr-3 pl-4 text-sm font-medium text-white transition-colors hover:bg-[#121715]/90"
            >
              {clientsContent.cta.label}
              <ChevronRightIcon className="size-4 opacity-50 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          </div>

          <ul className="grid min-w-0 flex-1 grid-cols-2 gap-3 py-3 sm:grid-cols-4 lg:py-3 lg:pl-3">
            {clientLogos.map((logo) => (
              <li
                key={logo.id}
                className="group/card relative isolate flex aspect-[163/104] items-center justify-center overflow-hidden rounded-md border border-black/[0.04] bg-[#FAF8F5] lg:aspect-[160/155]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-black/[0.02] opacity-0 transition-opacity duration-150 group-hover/card:opacity-100"
                />
                {logo.icon ? (
                  <span className="relative size-[3.35rem] overflow-hidden rounded-[12px] shadow-[0_0_0_1px_rgba(0,0,0,0.04)] sm:size-14">
                    <Image
                      src={logo.src}
                      alt={logo.name}
                      fill
                      sizes="56px"
                      className="object-cover grayscale transition-[filter] duration-150 group-hover/card:grayscale-0"
                    />
                  </span>
                ) : (
                  <span className="relative h-[4.25rem] w-[70%]">
                    <Image
                      src={logo.src}
                      alt={logo.name}
                      fill
                      sizes="(max-width: 640px) 36vw, 140px"
                      className="object-contain mix-blend-multiply grayscale transition-[filter] duration-150 group-hover/card:grayscale-0"
                      style={logo.scale ? { transform: `scale(${logo.scale})` } : undefined}
                    />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 border-t border-black/6 py-4 sm:flex-row sm:items-center sm:gap-8">
          <p className="shrink-0 text-sm font-medium text-[#121715]">
            {clientsContent.activityLabel}
          </p>
          <dl className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            {clientsContent.activity.map((item) => (
              <div key={item.id} className="flex items-baseline gap-2">
                <dt className="text-black/45">{item.label}</dt>
                <dd className="font-medium text-[#017BFF] tabular-nums">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
