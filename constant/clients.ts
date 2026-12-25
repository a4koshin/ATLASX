export type ClientLogo = {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  scale?: number;
  icon?: boolean;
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
  {
    id: "somcity",
    name: "Somcity",
    src: "/clients/SomcityLogo.png",
    width: 5225,
    height: 5225,
    scale: 1.9,
  },
  {
    id: "baroplus",
    name: "Baroplus",
    src: "/clients/Baroplus.png",
    width: 278,
    height: 264,
    icon: true,
  },
  {
    id: "dr-xaadle",
    name: "Dr Xaadle",
    src: "/clients/drxaadle.png",
    width: 1024,
    height: 1024,
    scale: 1.35,
  },
  {
    id: "ekoob",
    name: "Ekoob",
    src: "/clients/ekoob.png",
    width: 301,
    height: 273,
    icon: true,
  },
  {
    id: "phonivo",
    name: "Phonivo",
    src: "/clients/phonivo.jpeg",
    width: 1280,
    height: 427,
  },
  {
    id: "brr",
    name: "Bilan Relief and Recovery Organization",
    src: "/clients/brr.jpeg",
    width: 1280,
    height: 637,
  },
  {
    id: "fonex",
    name: "Fonex",
    src: "/clients/fonex.jpeg",
    width: 1280,
    height: 1280,
    scale: 1.25,
  },
  {
    id: "faulu",
    name: "Faulu Academy",
    src: "/clients/faulu.jpeg",
    width: 1280,
    height: 1184,
    scale: 1,
  },
];
