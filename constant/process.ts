import type { LucideIcon } from "lucide-react";
import { LifeBuoy, PenLine, Rocket, Search } from "lucide-react";

export type ProcessStep = {
  id: string;
  step: string;
  title: string;
  detail: string;
  icon: LucideIcon;
};

export const processContent = {
  eyebrow: "How we work",
  title: "A clear path from the first conversation to daily support.",
  description:
    "AtlasX keeps each project practical: understand the work, design the system, launch it, and stay available after go-live.",
} as const;

export const processSteps: ProcessStep[] = [
  {
    id: "understand",
    step: "01",
    title: "Understand",
    detail: "We learn how your team works and what the system needs to handle.",
    icon: Search,
  },
  {
    id: "design",
    step: "02",
    title: "Design",
    detail: "We shape the software, network, or support plan around that work.",
    icon: PenLine,
  },
  {
    id: "build",
    step: "03",
    title: "Build",
    detail: "We implement, test, and launch with the people who will use it.",
    icon: Rocket,
  },
  {
    id: "support",
    step: "04",
    title: "Support",
    detail: "We stay available after launch for fixes, changes, and daily operations.",
    icon: LifeBuoy,
  },
];
