import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Cloud,
  Handshake,
  Headset,
  ShieldCheck,
  Target,
  Users,
  Workflow,
} from "lucide-react";

export type AboutNavItem = {
  id: string;
  label: string;
  href: string;
};

export type AboutCard = {
  id: string;
  title: string;
  detail: string;
  href: string;
  cta: string;
  icon: LucideIcon;
};

export type AboutValue = {
  id: string;
  title: string;
  detail: string;
  icon: LucideIcon;
};

export type AboutTeamGroup = {
  id: string;
  title: string;
  detail: string;
  icon: LucideIcon;
};

export const aboutNav: AboutNavItem[] = [
  { id: "company", label: "Company", href: "/about" },
  { id: "team", label: "Team", href: "/about/team" },
  { id: "mission", label: "Mission", href: "/about/mission" },
];

export const aboutCompany = {
  eyebrow: "About AtlasX",
  title: "A technology partner for the systems your business runs on.",
  description:
    "AtlasX designs software, connects the places you work, and keeps cloud, security, and support with one team.",
  primaryCta: { label: "Get a Quote", href: "/contact" },
  secondaryCta: { label: "Meet the team", href: "/about/team" },
  storyEyebrow: "Company",
  storyTitle: "Built for the work teams already do.",
  story: [
    "AtlasX works with clinics, schools, stores, and hospitality teams. We start with how people already operate, then shape the software and infrastructure around that work.",
    "The same team can plan the system, build it, connect the network, and stay available after launch. That keeps decisions, support, and changes in one place.",
  ],
  pathsEyebrow: "About us",
  pathsTitle: "Company, team, and mission.",
  pathsDescription:
    "See who we are, how we work, and what AtlasX is building toward.",
  valuesEyebrow: "How we work",
  valuesTitle: "Practical systems, kept running.",
  valuesDescription:
    "These are the standards AtlasX uses from the first conversation through daily support.",
  impactEyebrow: "AtlasX today",
  impactTitle: "Work across the industries we serve.",
  impactDescription:
    "AtlasX supports software, infrastructure, and day-to-day operations for teams that need systems they can rely on.",
} as const;

export const aboutPaths: AboutCard[] = [
  {
    id: "company",
    title: "Company",
    detail: "Who we are and how we work with the teams we support.",
    href: "/about",
    cta: "Learn more",
    icon: Building2,
  },
  {
    id: "team",
    title: "Team",
    detail: "The people who plan, build, and support AtlasX systems.",
    href: "/about/team",
    cta: "Meet the team",
    icon: Users,
  },
  {
    id: "mission",
    title: "Mission",
    detail: "What AtlasX is building toward for the businesses we serve.",
    href: "/about/mission",
    cta: "Read the mission",
    icon: Target,
  },
];

export const aboutValues: AboutValue[] = [
  {
    id: "practical",
    title: "Practical first",
    detail:
      "We start with the work your team already does, then build only what that work needs.",
    icon: Workflow,
  },
  {
    id: "together",
    title: "One team",
    detail:
      "Software, networks, cloud, security, and support stay with the same people.",
    icon: Handshake,
  },
  {
    id: "security",
    title: "Security in the plan",
    detail:
      "Accounts, data, and networks are protected as part of the build, not added later.",
    icon: ShieldCheck,
  },
  {
    id: "support",
    title: "Support that stays",
    detail:
      "After launch, AtlasX remains available for fixes, changes, and daily operations.",
    icon: Headset,
  },
];

export const aboutTeam = {
  eyebrow: "Team",
  title: "The people behind AtlasX.",
  description:
    "Software, infrastructure, security, and support stay together, so the system and the people who run it are never split apart.",
  primaryCta: { label: "Get a Quote", href: "/contact" },
  secondaryCta: { label: "Our mission", href: "/about/mission" },
  groupsEyebrow: "How the team works",
  groupsTitle: "One group for the full system.",
  groupsDescription:
    "Each part of the work has a clear owner, and the same team stays accountable after launch.",
} as const;

export const aboutTeamGroups: AboutTeamGroup[] = [
  {
    id: "software",
    title: "Software and product",
    detail:
      "Plan and build the applications, websites, and internal tools your staff and customers use.",
    icon: Workflow,
  },
  {
    id: "infrastructure",
    title: "Networks and cloud",
    detail:
      "Connect offices and devices, then host and manage the systems those teams depend on.",
    icon: Cloud,
  },
  {
    id: "security",
    title: "Security",
    detail:
      "Protect accounts, data, and daily operations with controls teams can keep up.",
    icon: ShieldCheck,
  },
  {
    id: "support",
    title: "Support",
    detail:
      "Stay available when something breaks, slows down, or needs a change after launch.",
    icon: Headset,
  },
];

export const aboutMission = {
  eyebrow: "Mission",
  title: "What AtlasX is building toward.",
  description:
    "Help businesses run clearer operations with software and systems they can trust every day.",
  primaryCta: { label: "Get a Quote", href: "/contact" },
  secondaryCta: { label: "View services", href: "/services" },
  missionTitle: "Mission",
  mission:
    "AtlasX engineers intelligent software and the systems around it, so teams can work with less friction and more confidence.",
  visionTitle: "Vision",
  vision:
    "Be the team companies keep after launch, not only the team that builds the first version.",
  valuesEyebrow: "What guides the work",
  valuesTitle: "The same standards on every project.",
  valuesDescription:
    "AtlasX uses these values when planning a system, shipping it, and supporting it afterward.",
} as const;
