import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRightIcon } from "lucide-react";

import { Cta } from "@/components/cta";
import { ServiceHero } from "@/components/service-hero";
import { getService, serviceItems } from "@/constant/services";

export async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const related = serviceItems
    .filter((item) => item.id !== service.id)
    .slice(0, 3);
  const Icon = service.icon;

  return (
    <>
      <ServiceHero
        current={service.href}
        eyebrow="Services"
        title={service.label}
        description={service.description}
        primaryCta={{ label: "Get a Quote", href: "/contact" }}
        secondaryCta={{ label: "All services", href: "/services" }}
      />

      <section className="border-t border-black/6 bg-white py-16 md:py-24">
        <div className="site-container grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
          <div>
            <span className="flex size-9 items-center justify-center rounded-[6px] bg-[#017BFF]/8 text-[#017BFF]">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <h2 className="font-flare mt-5 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
              {service.detail}
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
            {service.overview}
          </p>
        </div>
      </section>

      <section className="border-t border-black/6 bg-[#F7FAFF] py-16 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#017BFF]">What is included</p>
            <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
              The work covered by {service.label.toLowerCase()}.
            </h2>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {service.includes.map((item, index) => (
              <li
                key={item}
                className="rounded-xl border border-black/6 bg-white p-5"
              >
                <span className="font-mono text-xs font-medium tracking-[0.08em] text-black/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 text-sm leading-6 text-black/70">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-black/6 bg-white py-16 md:py-24">
        <div className="site-container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#017BFF]">More services</p>
              <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
                Other ways AtlasX can help.
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex h-[42px] w-fit items-center gap-1 rounded-[4px] bg-[#017BFF] pr-3 pl-4 text-sm font-medium text-white transition-colors hover:bg-[#016AE0]"
            >
              View all services
              <ChevronRightIcon className="size-4 opacity-70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          </div>

          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {related.map((item) => {
              const RelatedIcon = item.icon;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-xl border border-black/6 bg-[#FAF8F5] p-5 transition-colors hover:border-[#017BFF]/25 hover:bg-white"
                  >
                    <span className="flex size-9 items-center justify-center rounded-[6px] bg-white text-[#017BFF] shadow-[0_0_0_1px_rgba(0,0,0,0.04)]">
                      <RelatedIcon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="mt-5 text-base font-medium text-[#121715] group-hover:text-[#017BFF]">
                      {item.label}
                    </span>
                    <span className="mt-2 text-sm leading-6 text-black/60">
                      {item.detail}
                    </span>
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

      <Cta />
    </>
  );
}

export function ServiceDetailFallback() {
  return (
    <div aria-busy="true" aria-live="polite">
      <section className="bg-transparent pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="site-container">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex h-8 w-24 rounded-[4px] border border-black/8 bg-white" />
            <span className="inline-flex h-8 w-40 rounded-[4px] border border-black/8 bg-white" />
            <span className="inline-flex h-8 w-36 rounded-[4px] border border-black/8 bg-white" />
          </div>
          <p className="mt-8 text-sm font-medium text-[#017BFF]">Services</p>
          <div className="mt-3 h-10 max-w-md rounded-md bg-black/[0.04]" />
          <div className="mt-4 h-5 max-w-sm rounded-md bg-black/[0.04]" />
          <div className="mt-6 flex gap-2.5">
            <span className="inline-flex h-[42px] w-32 rounded-[4px] bg-[#017BFF]/20" />
            <span className="inline-flex h-[42px] w-28 rounded-[4px] border border-black/10 bg-white" />
          </div>
        </div>
      </section>
      <section className="border-t border-black/6 bg-white py-16 md:py-24">
        <div className="site-container grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
          <div className="h-28 rounded-xl bg-[#F7FAFF]" />
          <div className="h-28 rounded-xl bg-[#FAF8F5]" />
        </div>
      </section>
    </div>
  );
}
