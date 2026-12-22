export type ClientLogo = {
  id: string;
  name: string;
  src: string | null;
  width: number;
  height: number;
};

export const clientsContent = {
  heading: "Trusted by teams that build and run their business with AtlasX.",
  cta: {
    label: "View case studies",
    href: "/portfolio",
  },
  activityLabel: "AtlasX today",
  activity: [
    { id: "projects", label: "Projects delivered", value: "48" },
    { id: "industries", label: "Industries served", value: "4" },
    { id: "systems", label: "Systems supported", value: "120+" },
    { id: "uptime", label: "Uptime", value: "99.9%" },
  ],
} as const;

export const clientLogos: ClientLogo[] = [
  { id: "logo-1", name: "Company logo", src: null, width: 120, height: 28 },
  { id: "logo-2", name: "Company logo", src: null, width: 120, height: 28 },
  { id: "logo-3", name: "Company logo", src: null, width: 120, height: 28 },
  { id: "logo-4", name: "Company logo", src: null, width: 120, height: 28 },
  { id: "logo-5", name: "Company logo", src: null, width: 120, height: 28 },
  { id: "logo-6", name: "Company logo", src: null, width: 120, height: 28 },
  { id: "logo-7", name: "Company logo", src: null, width: 120, height: 28 },
  { id: "logo-8", name: "Company logo", src: null, width: 120, height: 28 },
];
