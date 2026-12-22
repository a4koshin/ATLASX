import type { LucideIcon } from "lucide-react";
import { Handshake, Layers, ShieldCheck, Workflow } from "lucide-react";

export type WhyReason = {
  id: string;
  title: string;
  detail: string;
  icon: LucideIcon;
};

export const whyAtlasxContent = {
  eyebrow: "Why AtlasX",
  title: "Why teams choose AtlasX.",
  description:
    "One partner for the software you build and the systems you run, from the first plan through daily support.",
  cta: {
    label: "Get in touch",
    href: "/contact",
  },
} as const;

export const whyAtlasxReasons: WhyReason[] = [
  {
    id: "one-team",
    title: "One team, end to end",
    detail:
      "Software, apps, networks, cloud, security, and support stay with the same team.",
    icon: Layers,
  },
  {
    id: "built-around-work",
    title: "Built around your work",
    detail:
      "We shape each system around how your people, customers, and offices actually operate.",
    icon: Workflow,
  },
  {
    id: "security-first",
    title: "Security in the plan",
    detail:
      "Accounts, data, and networks are protected as part of the build, not added later.",
    icon: ShieldCheck,
  },
  {
    id: "support-stays",
    title: "Support that stays",
    detail:
      "After launch, you still have a team to fix issues, make changes, and keep things running.",
    icon: Handshake,
  },
];
