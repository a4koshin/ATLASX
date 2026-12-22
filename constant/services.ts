import type { LucideIcon } from "lucide-react";
import {
  Cloud,
  Code,
  Headset,
  Network,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

export type ServiceItem = {
  id: string;
  label: string;
  href: string;
  description: string;
  detail: string;
  icon: LucideIcon;
};

export const servicesContent = {
  eyebrow: "Services",
  title: "Everything your systems need, from the first build to daily support.",
  description:
    "AtlasX designs the software your team uses, connects the places you work, and keeps cloud, security, and support in one place.",
  cta: {
    label: "View all services",
    href: "/services",
  },
} as const;

export const serviceItems: ServiceItem[] = [
  {
    id: "software-development",
    label: "Software Development",
    href: "/services/software-development",
    description: "Custom software for your business",
    detail: "Plan, build, and ship systems shaped around the way your team works.",
    icon: Code,
  },
  {
    id: "web-and-mobile-apps",
    label: "Web and Mobile Apps",
    href: "/services/web-and-mobile-apps",
    description: "Websites and apps for every screen",
    detail: "Launch clear, fast products for customers and staff on web and mobile.",
    icon: Smartphone,
  },
  {
    id: "networking",
    label: "Networking",
    href: "/services/networking",
    description: "Connect offices, teams, and devices",
    detail: "Set up reliable networks so people, sites, and devices stay connected.",
    icon: Network,
  },
  {
    id: "cloud-and-hosting",
    label: "Cloud and Hosting",
    href: "/services/cloud-and-hosting",
    description: "Reliable cloud infrastructure and hosting",
    detail: "Host and manage the systems your business depends on every day.",
    icon: Cloud,
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    href: "/services/cybersecurity",
    description: "Protect systems, data, and daily operations",
    detail: "Reduce risk with practical protection for accounts, data, and networks.",
    icon: ShieldCheck,
  },
  {
    id: "it-support",
    label: "IT Support",
    href: "/services/it-support",
    description: "Help when your team needs it",
    detail: "Get steady support when something breaks, slows down, or needs a change.",
    icon: Headset,
  },
];
