import type { LucideIcon } from "lucide-react";
import { GraduationCap, HeartPulse, Hotel, ShoppingBag } from "lucide-react";

export type SolutionItem = {
  id: string;
  label: string;
  href: string;
  description: string;
  detail: string;
  icon: LucideIcon;
};

export const solutionsContent = {
  eyebrow: "Solutions",
  title: "Technology shaped around the way your industry works.",
  description:
    "AtlasX builds systems for the teams, customers, and daily operations inside each industry.",
  cta: {
    label: "View solutions",
    href: "/solutions",
  },
} as const;

export const solutionItems: SolutionItem[] = [
  {
    id: "healthcare",
    label: "Healthcare",
    href: "/solutions/healthcare",
    description: "Systems for clinics and care teams",
    detail: "Keep patient records, appointments, and staff workflows in one reliable place.",
    icon: HeartPulse,
  },
  {
    id: "education",
    label: "Education",
    href: "/solutions/education",
    description: "Tools for schools and learning teams",
    detail: "Support enrollment, classes, and communication for schools and training teams.",
    icon: GraduationCap,
  },
  {
    id: "retail",
    label: "Retail",
    href: "/solutions/retail",
    description: "Software for stores and online sales",
    detail: "Connect inventory, checkout, and customer orders across the counter and online.",
    icon: ShoppingBag,
  },
  {
    id: "hospitality",
    label: "Hospitality",
    href: "/solutions/hospitality",
    description: "Tools for hotels and guest services",
    detail: "Help hotels and venues manage bookings, guests, and day-to-day service.",
    icon: Hotel,
  },
];
