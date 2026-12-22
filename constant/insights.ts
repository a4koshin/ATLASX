export type InsightItem = {
  id: string;
  topic: string;
  title: string;
  detail: string;
  href: string;
};

export const insightsContent = {
  eyebrow: "Insights",
  title: "Notes on software, infrastructure, and support.",
  description:
    "Practical guidance for teams choosing systems, moving to the cloud, and protecting daily operations.",
  cta: {
    label: "View insights",
    href: "/insights",
  },
} as const;

export const insightItems: InsightItem[] = [
  {
    id: "software-fit",
    topic: "Software",
    title: "Choosing software that fits the way your team works",
    detail: "What to look for before you replace a tool your staff already depends on.",
    href: "/insights",
  },
  {
    id: "cloud-move",
    topic: "Cloud",
    title: "What to check before moving systems to the cloud",
    detail: "Access, backups, and daily operations to settle before a hosting change.",
    href: "/insights",
  },
  {
    id: "practical-security",
    topic: "Security",
    title: "How practical security protects daily operations",
    detail: "Simple controls for accounts, devices, and data that teams can actually keep up.",
    href: "/insights",
  },
];
