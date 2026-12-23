import { Suspense } from "react";
import type { Metadata } from "next";

import {
  ServiceDetail,
  ServiceDetailFallback,
} from "@/components/service-detail";
import { getService, serviceItems } from "@/constant/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return serviceItems.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return { title: "Service | AtlasX" };
  }

  return {
    title: `${service.label} | AtlasX`,
    description: service.overview,
  };
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-transparent">
      <Suspense fallback={<ServiceDetailFallback />}>
        <ServiceDetail params={params} />
      </Suspense>
    </main>
  );
}
