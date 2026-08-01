import type { Metadata } from "next"

import { CtaSection } from "@/components/cta-section"

export const metadata: Metadata = {
  title: "Contact Us | AtlasX",
  description:
    "Start a project with AtlasX — from vision to engineered product.",
}

export default function ContactUsPage() {
  return (
    <main className="flex-1 bg-white">
      <CtaSection />
    </main>
  )
}
