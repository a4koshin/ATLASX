import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { Cta } from "@/components/cta";
import { Process } from "@/components/process";
import { ServiceHero } from "@/components/service-hero";
import { serviceItems, servicesPage } from "@/constant/services";

export const metadata: Metadata = {
  title: "Services | AtlasX",
  description:
    "Explore AtlasX services for software, web and mobile apps, networking, cloud, cybersecurity, and IT support.",
};

export default function ServicesPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-transparent">
      <ServiceHero
        current="/services"
        eyebrow={servicesPage.eyebrow}
        title={servicesPage.title}
        description={servicesPage.description}
        primaryCta={servicesPage.primaryCta}
        secondaryCta={servicesPage.secondaryCta}
      />

      <section className="border-t border-black/6 bg-white py-16 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#017BFF]">
              {servicesPage.listEyebrow}
            </p>
            <h2 className="font-flare mt-3 text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-[#121715] md:text-[2.15rem]">
              {servicesPage.listTitle}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-black/60 md:text-[0.95rem] md:leading-7">
              {servicesPage.listDescription}
            </p>
          </div>

          <div className="mt-10 grid gap-10">
            {servicesPage.groups.map((group) => (
              <div key={group.id}>
                <div className="max-w-xl">
                  <h3 className="text-base font-medium text-[#121715]">{group.label}</h3>
                  <p className="mt-1 text-sm leading-6 text-black/60">{group.detail}</p>
                </div>
                <ul className="mt-4 grid gap-3 md:grid-cols-3">
                  {group.ids.map((id) => {
                    const service = serviceItems.find((item) => item.id === id);
                    if (!service) {
                      return null;
                    }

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
                          <span className="mt-1 text-sm text-black/45">
                            {service.description}
                          </span>
                          <span className="mt-3 text-sm leading-6 text-black/60">
                            {service.detail}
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
            ))}
          </div>
        </div>
      </section>

      <Process />
      <Cta />
    </main>
  );
}
