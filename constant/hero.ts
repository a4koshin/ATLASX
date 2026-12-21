export const heroBrand = {
  icon: {
    src: "/atlas-icon.jpg",
    alt: "AtlasX",
    width: 32,
    height: 32,
  },
} as const;

export const heroContent = {
  eyebrow: {
    label: "Technology",
    href: "/services",
  },
  title: "Intelligence meets innovation, building technology for what's next.",
  description: {
    before: "We engineer",
    highlight: "intelligent software and AI-powered solutions",
    after: "that drive business forward.",
  },
  primaryCta: {
    label: "Get in touch",
    href: "/contact",
  },
  secondaryCta: {
    label: "View services",
    href: "/services",
  },
  preview: {
    title: "Overview",
    tabs: ["Overview", "Cloud", "Security"],
    label: "Overview",
    heading: "Your systems at a glance",
    summary: "See networks, cloud, and security in one place.",
    nav: [
      "Overview",
      "Networks",
      "Cloud",
      "Security",
      "Support",
      "Analytics",
    ],
    stats: [
      { label: "Uptime", value: "99.9%" },
      { label: "Sites", value: "48" },
      { label: "Support", value: "Online" },
    ],
    cards: [
      {
        title: "Cloud",
        detail: "Host and manage your business systems.",
      },
      {
        title: "Security",
        detail: "Protect your data and daily operations.",
      },
      {
        title: "Networks",
        detail: "Connect your offices and devices.",
      },
      {
        title: "Support",
        detail: "Get help from our team when you need it.",
      },
    ],
  },
} as const;
