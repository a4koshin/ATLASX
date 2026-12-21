export type HeaderNavItem = {
  id: string;
  label: string;
  href: string;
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
  label: "Get Started",
  href: "/contact",
} as const;

export const headerNavItems: HeaderNavItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
  },
  {
    id: "about",
    label: "About",
    href: "/about",
  },
  {
    id: "services",
    label: "Services",
    href: "/services",
  },
  {
    id: "products",
    label: "Products",
    href: "/products",
  },
];
