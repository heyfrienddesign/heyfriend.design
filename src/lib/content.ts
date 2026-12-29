export const CONTACT_EMAIL = "heyfrienddesign@gmail.com";
export const PERSONAL_SITE = "https://michaelkuhn.design";

export const NAV_LINKS = [
  { href: "#story", label: "Story" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
] as const;

export type ServiceId =
  | "screen-printing"
  | "live-popup"
  | "branding"
  | "product-web";

export type WorkFilter = "All" | "Branding" | "Screen Printing" | "Graphic Design";

export type Project = {
  slug: string;
  name: string;
  categories: string;
  filters: Exclude<WorkFilter, "All">[];
  image: string;
  alt: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "mesa",
    name: "Mesa",
    categories: "Logo Design, Visual Identity",
    filters: ["Branding"],
    image: "/images/mesa.png",
    alt: "Mesa homeowner Visa cards with a teal house mark and identity system",
  },
  {
    slug: "tent-studios",
    name: "Tent Studios",
    categories: "Logo Design",
    filters: ["Branding"],
    image: "/images/tent-studios.jpg",
    alt: "Tent Studios circular blade sign mounted on a brick storefront",
  },
  {
    slug: "abari-game-bar",
    name: "Abari Game Bar",
    categories: "Graphic Design",
    filters: ["Graphic Design"],
    image: "/images/abari-game-bar.png",
    alt: "Abari Game Bar 3 year anniversary gold emblem over an arcade floor",
  },
  {
    slug: "tender-cloth-co",
    name: "Tender Cloth Co.",
    categories: "Branding",
    filters: ["Branding"],
    image: "/images/tender-cloth-co.png",
    alt: "Tender Cloth Co. circular wordmark and TCC leaf monogram in navy",
  },
  {
    slug: "care",
    name: "Care",
    categories: "Visual Identity, Album Art",
    filters: ["Branding", "Graphic Design"],
    image: "/images/care.png",
    alt: "Care album art with purple drumsticks, plastic wrap, and a grainy black field",
  },
  {
    slug: "donut-homie",
    name: "Donut Homie",
    categories: "Branding",
    filters: ["Branding"],
    image: "/images/donut-homie.png",
    alt: "Donut Homie donut-shaped wordmark and repeating pattern in pink, orange, and navy",
  },
  {
    slug: "meiira",
    name: "Meiira",
    categories: "Logo Design, Screen Printing",
    filters: ["Branding", "Screen Printing"],
    image: "/images/meiira.png",
    alt: "Meiira Home Improvement Inc white tees with black chest and back prints",
  },
  {
    slug: "hey-friend",
    name: "Hey Friend",
    categories: "Branding, Screen Printing",
    filters: ["Branding", "Screen Printing"],
    image: "/images/hey-friend.png",
    alt: "Hey Friend cream tees with a red upside-down smile print against a beach backdrop",
  },
];

export const WORK_FILTERS: WorkFilter[] = [
  "All",
  "Branding",
  "Screen Printing",
  "Graphic Design",
];

export const SERVICES = [
  {
    id: "print" as const,
    quoteServices: ["screen-printing", "live-popup"] as ServiceId[],
    number: "01",
    title: "Screen Printing & Live Pop-Ups",
    blurb:
      "Small-run apparel drops, custom merch, blank sourcing, and live on-site printing for events and pop-ups.",
    deliverables: [
      "Small-run tees, hoodies, hats, and totes",
      "Blank sourcing and print-ready art help",
      "Live printing setups for markets and events",
    ],
  },
  {
    id: "branding" as const,
    quoteServices: ["branding"] as ServiceId[],
    number: "02",
    title: "Branding & Visual Identity",
    blurb:
      "Logo design, visual identity systems, brand strategy guides, and graphics that flip the perspective on brand.",
    deliverables: [
      "Logo design and visual identity",
      "Brand guides and graphic systems",
      "Launch-ready marks for shops, bands, and side hustles",
    ],
  },
  {
    id: "product" as const,
    quoteServices: ["product-web"] as ServiceId[],
    number: "03",
    title: "Product & Web Design",
    blurb:
      "UX/UI, websites, and mobile or web product design that advocates for the best possible user experience.",
    deliverables: [
      "Websites and product UI",
      "UX flows that stay simple under pressure",
      "Staff-level product craft, without the agency fog",
    ],
  },
];

export const QUOTE_SERVICES: { id: ServiceId; label: string }[] = [
  { id: "screen-printing", label: "Screen Printing / Merch" },
  { id: "live-popup", label: "Live Printing Pop-Up" },
  { id: "branding", label: "Branding & Identity" },
  { id: "product-web", label: "Product / Web Design" },
];

export const QUANTITY_OPTIONS = ["24–48", "50–100", "100–250", "250+"] as const;
export const GARMENT_OPTIONS = [
  "Tees",
  "Hoodies / Crewnecks",
  "Hats",
  "Totes",
  "Not sure yet",
] as const;
export const ARTWORK_OPTIONS = ["Print-ready", "Need design help"] as const;
export const SCOPE_OPTIONS = [
  "Starting from scratch",
  "Refresh / Redesign",
  "Specific deliverable",
] as const;
export const TIMELINE_OPTIONS = ["2–3 weeks", "1–2 months", "Flexible"] as const;
export const BUDGET_OPTIONS = [
  "Under $1k",
  "$1k–$3k",
  "$3k–$7.5k",
  "$7.5k+",
  "Not sure yet",
] as const;
