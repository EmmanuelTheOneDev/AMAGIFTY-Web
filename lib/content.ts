export type PortfolioCategory =
  | "wedding"
  | "birthday"
  | "celebration"
  | "corporate"
  | "detail";

export type PortfolioItem = {
  id: string;
  slug: string;
  title: string;
  category: PortfolioCategory;
  categoryLabel: string;
  kind: "video" | "image";
  src: string;
  mobileSrc?: string;
  poster?: string;
  alt: string;
  description: string;
  location?: string;
  /** Owner-approved for public publication. Curated for the AMAGIFTY portfolio. */
  approved: boolean;
  featured: boolean;
  source: "local-preview" | "unsplash";
};

/** Local portfolio assets. */
export const localPortfolio: PortfolioItem[] = [
  {
    id: "p03",
    slug: "proposal-details",
    title: "Proposal Details",
    category: "detail",
    categoryLabel: "Wedding / Detail",
    kind: "video",
    src: "/media/portfolio/previews/P03.mp4",
    mobileSrc: "/media/portfolio/previews/mobile/P03.mp4",
    poster: "/media/portfolio/posters/P03-poster.jpg",
    alt: "Event decor details captured by AMAGIFTY",
    description: "Proposal moments captured with care.",
    approved: false,
    featured: true,
    source: "local-preview",
  },
  {
    id: "l12",
    slug: "nana-traditional-wedding",
    title: "Nana Traditional Wedding",
    category: "wedding",
    categoryLabel: "Wedding",
    kind: "video",
    src: "/media/portfolio/previews/L12.mp4",
    mobileSrc: "/media/portfolio/previews/mobile/L12.mp4",
    poster: "/media/portfolio/posters/L12-poster.jpg",
    alt: "Traditional wedding coverage by AMAGIFTY",
    description: "Traditional wedding coverage. A moment captured with care.",
    approved: false,
    featured: true,
    source: "local-preview",
  },
  {
    id: "l01",
    slug: "70th-birthday-icc-ui",
    title: "70th Birthday at ICC UI",
    category: "birthday",
    categoryLabel: "Birthday",
    kind: "video",
    src: "/media/portfolio/previews/L01.mp4",
    mobileSrc: "/media/portfolio/previews/mobile/L01.mp4",
    poster: "/media/portfolio/posters/L01-poster.jpg",
    alt: "70th birthday event coverage by AMAGIFTY",
    description: "Birthday celebration coverage. A moment captured with care.",
    location: "ICC UI",
    approved: false,
    featured: true,
    source: "local-preview",
  },
  {
    id: "l10",
    slug: "mothers-day-highlights",
    title: "Mother's Day Highlights",
    category: "celebration",
    categoryLabel: "Celebration",
    kind: "video",
    src: "/media/portfolio/previews/L10.mp4",
    mobileSrc: "/media/portfolio/previews/mobile/L10.mp4",
    poster: "/media/portfolio/posters/L10-poster.jpg",
    alt: "Mother's Day celebration highlights by AMAGIFTY",
    description: "Celebration highlights. A moment captured with care.",
    approved: false,
    featured: false,
    source: "local-preview",
  },
  {
    id: "l07",
    slug: "ofm-trade-fair-highlights",
    title: "OFM Trade Fair Highlights",
    category: "corporate",
    categoryLabel: "Corporate",
    kind: "video",
    src: "/media/portfolio/previews/L07.mp4",
    mobileSrc: "/media/portfolio/previews/mobile/L07.mp4",
    poster: "/media/portfolio/posters/L07-poster.jpg",
    alt: "OFM Trade Fair event highlights by AMAGIFTY",
    description: "Trade fair event coverage. A moment captured with care.",
    approved: false,
    featured: true,
    source: "local-preview",
  },
  {
    id: "l13",
    slug: "ofm-trade-fair-bts",
    title: "OFM Trade Fair BTS",
    category: "corporate",
    categoryLabel: "Behind the Scenes",
    kind: "video",
    src: "/media/portfolio/previews/L13.mp4",
    poster: "/media/portfolio/posters/L13-poster.jpg",
    alt: "Behind-the-scenes coverage at OFM Trade Fair by AMAGIFTY",
    description: "Behind-the-scenes coverage. A moment captured with care.",
    approved: false,
    featured: false,
    source: "local-preview",
  },
  {
    id: "p01",
    slug: "proposal-moment-01",
    title: "Proposal Moment I",
    category: "detail",
    categoryLabel: "Proposal",
    kind: "video",
    src: "/media/portfolio/previews/P01.mp4",
    mobileSrc: "/media/portfolio/previews/mobile/P01.mp4",
    poster: "/media/portfolio/posters/P01-poster.jpg",
    alt: "Proposal moment captured by AMAGIFTY",
    description: "An intimate proposal moment captured with care.",
    approved: false,
    featured: false,
    source: "local-preview",
  },
  {
    id: "p02",
    slug: "proposal-moment-02",
    title: "Proposal Moment II",
    category: "detail",
    categoryLabel: "Proposal",
    kind: "video",
    src: "/media/portfolio/previews/P02.mp4",
    mobileSrc: "/media/portfolio/previews/mobile/P02.mp4",
    poster: "/media/portfolio/posters/P02-poster.jpg",
    alt: "Proposal celebration captured by AMAGIFTY",
    description: "Quiet details and reaction from a surprise proposal.",
    approved: false,
    featured: false,
    source: "local-preview",
  },
];

export const weddingPackages = [
  {
    name: "Basics / Highlights",
    priceLabel: "₦80K",
    featured: false,
    includes: ["Pre-wedding shoot", "Bridal shower", "Marriage proposal"],
    note: "Naira. Location and event days may affect the final quote.",
  },
  {
    name: "Hotel Glam Up",
    priceLabel: "₦120K",
    featured: true,
    includes: [
      "Video contents at the hotel only",
      "Outfit detailing video",
      "Transition videos",
      "Contents with family/friends at the hotel",
    ],
    note: "Naira. Location and event days may affect the final quote.",
  },
  {
    name: "Full Package",
    priceLabel: "₦200K",
    featured: false,
    includes: [
      "Outfit detailing videos",
      "Transition videos",
      "Contents with bride, groom, family and friends",
      "Guest content",
      "Full-event highlights",
      "Fun moments and raw videos based on request",
    ],
    note: "Naira. Location and event days may affect the final quote.",
  },
] as const;

export const addOns = [
  "Additional coverage hours",
  "Additional event days",
  "Extra edited videos/reels",
  "Express content delivery",
  "Additional locations",
  "Raw footage delivery",
] as const;

export const eventTypes = [
  "Wedding",
  "Birthday",
  "Bridal shower",
  "Baby shower",
  "Anniversary",
  "Proposal",
  "Corporate event",
  "Other celebration",
] as const;

export const socialPlatforms = ["Instagram", "TikTok", "Facebook", "X"] as const;




