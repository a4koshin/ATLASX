import type { Metadata } from "next"

import { ServicesSection } from "@/components/services-section"

export const metadata: Metadata = {
  title: "Services | AtlasX",
  description:
    "Web platforms, mobile apps, AI solutions, and cloud infrastructure from AtlasX.",
}

export default function ServicesPage() {
  return (
    <main className="flex-1 bg-white">
      <ServicesSection />
    </main>
  )
}
