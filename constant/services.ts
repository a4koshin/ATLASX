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

export type ServiceDetail = {
  overview: string;
  includes: string[];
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

export const servicesPage = {
  eyebrow: "Services",
  title: "Software, infrastructure, and support in one place.",
  description:
    "AtlasX builds the systems your team uses and stays with them after launch, from the first plan through daily operations.",
  primaryCta: { label: "Get a Quote", href: "/contact" },
  secondaryCta: { label: "View solutions", href: "/solutions" },
  listEyebrow: "What we do",
  listTitle: "Six services, one team.",
  listDescription:
    "Start with one service or combine them. The same team can plan, build, connect, protect, and support the work.",
  groups: [
    {
      id: "build",
      label: "Build",
      detail: "Software and apps shaped around the way your people work.",
      ids: ["software-development", "web-and-mobile-apps", "networking"],
    },
    {
      id: "operate",
      label: "Operate",
      detail: "Cloud, security, and support for the systems you already run.",
      ids: ["cloud-and-hosting", "cybersecurity", "it-support"],
    },
  ],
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

export const serviceDetails: Record<string, ServiceDetail> = {
  "software-development": {
    overview:
      "AtlasX plans and builds software around the work your team already does, so the system fits daily operations instead of forcing a new way of working.",
    includes: [
      "Discovery of the workflows, users, and records the system needs to handle",
      "Custom applications for staff, customers, and internal operations",
      "Integrations with the tools your team already relies on",
      "Launch support and changes after the first release",
    ],
  },
  "web-and-mobile-apps": {
    overview:
      "AtlasX designs websites and apps that stay clear on every screen, for customers who visit and for staff who use them every day.",
    includes: [
      "Websites for customers, services, and company information",
      "Web and mobile apps for bookings, orders, and staff work",
      "Layouts that stay readable on phone, tablet, and desktop",
      "Updates after launch when content or workflows change",
    ],
  },
  networking: {
    overview:
      "AtlasX connects offices, teams, and devices so people can reach the systems they need without waiting on an unreliable network.",
    includes: [
      "Office and site networks for staff, guests, and devices",
      "Connections between locations that need to share systems",
      "Setup for the devices and services that depend on the network",
      "Checks and changes when the network slows down or grows",
    ],
  },
  "cloud-and-hosting": {
    overview:
      "AtlasX hosts and manages the systems your business depends on, with access, backups, and day-to-day care kept in view.",
    includes: [
      "Hosting for websites, applications, and internal systems",
      "Access setup for the people who need to use each system",
      "Backups and recovery planning before a change is made",
      "Ongoing management when usage, storage, or services change",
    ],
  },
  cybersecurity: {
    overview:
      "AtlasX protects accounts, data, and networks with practical controls your team can keep up as part of daily operations.",
    includes: [
      "Account and access protection for staff and administrators",
      "Safeguards for the data your systems store and share",
      "Network and device practices that reduce everyday risk",
      "Reviews when a system, office, or team changes",
    ],
  },
  "it-support": {
    overview:
      "AtlasX stays available when something breaks, slows down, or needs a change, so your team is not left to solve system problems alone.",
    includes: [
      "Help for staff when a tool, device, or account stops working",
      "Changes to systems after launch, from small fixes to new needs",
      "Checks that keep daily operations moving",
      "A clear path to the same team that built or manages the system",
    ],
  },
};

export function getService(slug: string) {
  const service = serviceItems.find((item) => item.id === slug);
  const detail = serviceDetails[slug];

  if (!service || !detail) {
    return null;
  }

  return { ...service, ...detail };
}
