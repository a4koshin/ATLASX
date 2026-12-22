export type PortfolioItem = {
  id: string;
  industry: string;
  title: string;
  detail: string;
  href: string;
};

export const portfolioContent = {
  eyebrow: "Portfolio",
  title: "Selected work across the industries we serve.",
  description:
    "A look at the kinds of systems AtlasX builds for clinics, schools, stores, and guest teams.",
  cta: {
    label: "View portfolio",
    href: "/portfolio",
  },
} as const;

export const portfolioItems: PortfolioItem[] = [
  {
    id: "healthcare-operations",
    industry: "Healthcare",
    title: "Clinic operations platform",
    detail: "Appointments, records, and staff workflows kept in one place for care teams.",
    href: "/portfolio",
  },
  {
    id: "education-workflows",
    industry: "Education",
    title: "School communication tools",
    detail: "Enrollment, classes, and updates organized for schools and learning teams.",
    href: "/portfolio",
  },
  {
    id: "retail-sales",
    industry: "Retail",
    title: "Store and online orders",
    detail: "Inventory, checkout, and customer orders connected across the counter and online.",
    href: "/portfolio",
  },
];
