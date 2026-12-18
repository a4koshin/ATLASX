export type FooterLink = {
  id: string;
  label: string;
  href: string;
};

export type FooterSocialLink = {
  id: string;
  label: string;
  href: string;
  icon: "x" | "instagram" | "linkedin";
};

export type FooterColumn = {
  id: string;
  title: string;
  links: FooterLink[];
};

const atlasxLogo = {
  src: "/atlasx-logo.png",
  alt: "AtlasX",
  width: 1001,
  height: 183,
} as const;

export const footerBrand = {
  href: "/",
  label: atlasxLogo,
  watermark: {
    ...atlasxLogo,
    src: "/atlasx-watermark.png",
  },
} as const;

export const footerSocial = {
  label: "Social Media",
  links: [
    {
      id: "x",
      label: "X",
      href: "https://x.com",
      icon: "x",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://instagram.com",
      icon: "instagram",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com",
      icon: "linkedin",
    },
  ] satisfies FooterSocialLink[],
};

export const footerReachOut = {
  title: "Reach out to us",
  card: {
    href: "https://wa.me",
    title: "Contact us on WhatsApp",
    description: "Our associate will reply within 24h",
  },
} as const;

export const footerColumns: FooterColumn[] = [
  {
    id: "features",
    title: "Features",
    links: [
      {
        id: "subscription-management",
        label: "Subscription Management",
        href: "/services",
      },
      {
        id: "custom-checkout",
        label: "Custom checkout",
        href: "/products",
      },
      {
        id: "campaign-strategy",
        label: "Campaign strategy",
        href: "/services",
      },
    ],
  },
  {
    id: "explore",
    title: "Explore",
    links: [
      {
        id: "features",
        label: "Features",
        href: "/services",
      },
      {
        id: "pricing",
        label: "Pricing",
        href: "/products",
      },
      {
        id: "calculator",
        label: "Calculator",
        href: "/products",
      },
    ],
  },
  {
    id: "help",
    title: "Help",
    links: [
      {
        id: "faqs",
        label: "FAQs",
        href: "/about",
      },
      {
        id: "email",
        label: "Email",
        href: "/contact",
      },
      {
        id: "help-centre",
        label: "Help centre",
        href: "/contact",
      },
    ],
  },
];

export const footerLegal = {
  copyright: "© 2025 AtlasX. All rights reserved.",
  links: [
    {
      id: "terms",
      label: "Terms of Service",
      href: "/terms",
    },
    {
      id: "privacy",
      label: "Privacy Policy",
      href: "/privacy",
    },
    {
      id: "cookies",
      label: "Cookie Policy",
      href: "/cookies",
    },
  ] satisfies FooterLink[],
};
