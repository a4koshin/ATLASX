import type { Metadata } from "next"

import { PortfolioSection } from "@/components/portfolio-section"

export const metadata: Metadata = {
  title: "Portfolio | AtlasX",
  description:
    "Selected AtlasX work across web platforms, mobile apps, AI solutions, and cloud infrastructure.",
}

export default function PortfolioPage() {
  return (
    <main className="flex-1 bg-white">
      <PortfolioSection />
    </main>
  )
}
