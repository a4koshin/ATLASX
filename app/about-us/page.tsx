import type { Metadata } from "next"

import { AboutSection } from "@/components/about-section"

export const metadata: Metadata = {
  title: "About Us | AtlasX",
  description:
    "AtlasX is a product engineering studio turning ideas into lasting digital products.",
}

export default function AboutUsPage() {
  return (
    <main className="flex-1 bg-white">
      <AboutSection />
    </main>
  )
}
