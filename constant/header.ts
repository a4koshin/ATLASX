import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Cloud,
  Code,
  GraduationCap,
  Headset,
  HeartPulse,
  Hotel,
  Network,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Target,
  Users,
} from "lucide-react";

export type MegaLink = {
  id: string;
  label: string;
  href: string;
  description: string;
  icon: LucideIcon;
};

export type MegaColumn = {
  id: string;
  label: string;
  links: MegaLink[];
};

export type MegaFeature = {
  label: string;
  title: string;
  href: string;
  cta: string;
};

export type MegaMenu = {
  columns: MegaColumn[];
  feature: MegaFeature;
};

export type NavItem = {
  id: string;
  label: string;
  href: string;
  menu?: MegaMenu;
};

export const headerBrand = {
  label: "AtlasX",
  href: "/",
  logoSrc: "/logo.jpg",
  logoAlt: "AtlasX logo",
  logoWidth: 1847,
  logoHeight: 356,
} as const;

export const headerCta = {
  label: "Get a Quote",
  href: "/contact",
} as const;

export const headerNavItems: NavItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    menu: {
      columns: [
        {
          id: "about",
          label: "About",
          links: [
            {
              id: "company",
              label: "Company",
              href: "/about",
              description: "Who we are and how we work",
              icon: Building2,
            },
            {
              id: "team",
              label: "Team",
              href: "/about/team",
              description: "The people behind AtlasX",
              icon: Users,
            },
            {
              id: "mission",
              label: "Mission",
              href: "/about/mission",
              description: "What we are building toward",
              icon: Target,
            },
          ],
        },
      ],
      feature: {
        label: "About AtlasX",
        title: "Meet the team and the mission behind the work.",
        href: "/about",
        cta: "Learn more",
      },
    },
  },
  {
    id: "services",
    label: "Services",
    href: "/services",
    menu: {
      columns: [
        {
          id: "build",
          label: "Build",
          links: [
            {
              id: "software-development",
              label: "Software Development",
              href: "/services/software-development",
              description: "Custom software for your business",
              icon: Code,
            },
            {
              id: "web-and-mobile-apps",
              label: "Web and Mobile Apps",
              href: "/services/web-and-mobile-apps",
              description: "Websites and apps for every screen",
              icon: Smartphone,
            },
            {
              id: "networking",
              label: "Networking",
              href: "/services/networking",
              description: "Connect offices, teams, and devices",
              icon: Network,
            },
          ],
        },
        {
          id: "operate",
          label: "Operate",
          links: [
            {
              id: "cloud-and-hosting",
              label: "Cloud and Hosting",
              href: "/services/cloud-and-hosting",
              description: "Reliable cloud infrastructure and hosting",
              icon: Cloud,
            },
            {
              id: "cybersecurity",
              label: "Cybersecurity",
              href: "/services/cybersecurity",
              description: "Protect systems, data, and daily operations",
              icon: ShieldCheck,
            },
            {
              id: "it-support",
              label: "IT Support",
              href: "/services/it-support",
              description: "Help when your team needs it",
              icon: Headset,
            },
          ],
        },
      ],
      feature: {
        label: "Services",
        title: "See how AtlasX builds technology for what comes next.",
        href: "/services",
        cta: "View services",
      },
    },
  },
  {
    id: "solutions",
    label: "Solutions",
    href: "/solutions",
    menu: {
      columns: [
        {
          id: "industries",
          label: "By industry",
          links: [
            {
              id: "healthcare",
              label: "Healthcare",
              href: "/solutions/healthcare",
              description: "Systems for clinics and care teams",
              icon: HeartPulse,
            },
            {
              id: "education",
              label: "Education",
              href: "/solutions/education",
              description: "Tools for schools and learning teams",
              icon: GraduationCap,
            },
            {
              id: "retail",
              label: "Retail",
              href: "/solutions/retail",
              description: "Software for stores and online sales",
              icon: ShoppingBag,
            },
            {
              id: "hospitality",
              label: "Hospitality",
              href: "/solutions/hospitality",
              description: "Tools for hotels and guest services",
              icon: Hotel,
            },
          ],
        },
      ],
      feature: {
        label: "Solutions",
        title: "Technology shaped around the way your industry works.",
        href: "/solutions",
        cta: "View solutions",
      },
    },
  },
  {
    id: "portfolio",
    label: "Portfolio",
    href: "/portfolio",
  },
  {
    id: "insights",
    label: "Insights",
    href: "/insights",
  },
];
