import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { CtaSection } from "@/components/cta-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { ServicesSection } from "@/components/services-section"

export default function Home() {
  return (
    <main className="flex-1 bg-white">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <CtaSection />
    </main>
  )
}
