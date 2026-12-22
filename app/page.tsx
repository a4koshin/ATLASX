import { Clients } from "@/components/clients";
import { Cta } from "@/components/cta";
import { Hero } from "@/components/hero";
import { Insights } from "@/components/insights";
import { Portfolio } from "@/components/portfolio";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { Solutions } from "@/components/solutions";
import { WhyAtlasx } from "@/components/why-atlasx";

export default function Home() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-transparent">
      <Hero />
      <Clients />
      <WhyAtlasx />
      <Services />
      <Solutions />
      <Process />
      <Portfolio />
      <Insights />
      <Cta />
    </main>
  );
}
