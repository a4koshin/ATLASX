export type NavItem = {
  id: string;
  name: string;
  url: string;
};

export const navItems: NavItem[] = [
  {
    id: "home",
    name: "Home",
    url: "/",
  },
  {
    id: "about-us",
    name: "About Us",
    url: "/about-us",
  },
  {
    id: "services",
    name: "Services",
    url: "/services",
  },
  {
    id: "portfolio",
    name: "Portfolio",
    url: "/portfolio",
  },
  {
    id: "contact-us",
    name: "Contact Us",
    url: "/contact-us",
  },
];
