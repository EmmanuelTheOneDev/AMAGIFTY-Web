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
  poster?: string;
  alt: string;
  description: string;
  location?: string;
  /** Owner-approved for public publication. Local supplied files are pending review. */
  approved: boolean;
  featured: boolean;
  source: "local-preview" | "unsplash";
};

/** Local portfolio assets supplied by the owner (development previews only; approval pending). */
export const localPortfolio: PortfolioItem[] = [
  {
    id: "p03",
    slug: "decor-details",
    title: "Decor Details",
    category: "detail",
    categoryLabel: "Wedding / Detail",
    kind: "video",
    src: "/media/portfolio/previews/P03.mp4",
    poster: "/media/portfolio/posters/P03-poster.jpg",
    alt: "Event decor details captured by AMAGIFTY",
    description: "Decor and detail coverage. Filename-based label; owner review pending.",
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
    poster: "/media/portfolio/posters/L12-poster.jpg",
    alt: "Traditional wedding coverage by AMAGIFTY",
    description: "Traditional wedding coverage. Filename-based label; owner review pending.",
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
    poster: "/media/portfolio/posters/L01-poster.jpg",
    alt: "70th birthday event coverage by AMAGIFTY",
    description: "Birthday celebration coverage. Filename-based label; owner review pending.",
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
    poster: "/media/portfolio/posters/L10-poster.jpg",
    alt: "Mother's Day celebration highlights by AMAGIFTY",
    description: "Celebration highlights. Filename-based label; owner review pending.",
    approved: false,
    featured: false,
    source: "local-preview",
  },
  {
    id: "l07",
    slug: "ofm-tradefare-highlights",
    title: "OFM Tradefare Highlights",
    category: "corporate",
    categoryLabel: "Corporate",
    kind: "video",
    src: "/media/portfolio/previews/L07.mp4",
    poster: "/media/portfolio/posters/L07-poster.jpg",
    alt: "OFM Tradefare event highlights by AMAGIFTY",
    description: "Trade fair event coverage. Filename-based label; owner review pending.",
    approved: false,
    featured: true,
    source: "local-preview",
  },
  {
    id: "l13",
    slug: "ofm-tradefare-bts",
    title: "OFM Tradefare BTS",
    category: "corporate",
    categoryLabel: "Behind the Scenes",
    kind: "video",
    src: "/media/portfolio/previews/L13.mp4",
    poster: "/media/portfolio/posters/L13-poster.jpg",
    alt: "Behind-the-scenes coverage at OFM Tradefare by AMAGIFTY",
    description: "Behind-the-scenes coverage. Filename-based label; owner review pending.",
    approved: false,
    featured: false,
    source: "local-preview",
  },
  {
    id: "p01",
    slug: "proposal-moment-01",
    title: "Proposal Moment (Review needed)",
    category: "detail",
    categoryLabel: "Proposal / Review",
    kind: "video",
    src: "/media/portfolio/previews/P01.mp4",
    poster: "/media/portfolio/posters/P01-poster.jpg",
    alt: "Proposal event footage pending owner identification",
    description: "Opaque original filename; owner identification and approval required before publication.",
    approved: false,
    featured: false,
    source: "local-preview",
  },
  {
    id: "p02",
    slug: "proposal-moment-02",
    title: "Proposal Moment (Review needed)",
    category: "detail",
    categoryLabel: "Proposal / Review",
    kind: "video",
    src: "/media/portfolio/previews/P02.mp4",
    poster: "/media/portfolio/posters/P02-poster.jpg",
    alt: "Proposal event footage pending owner identification",
    description: "Opaque original filename; owner identification and approval required before publication.",
    approved: false,
    featured: false,
    source: "local-preview",
  },
];

/** Supplementary Unsplash imagery for atmosphere only — never presented as AMAGIFTY work. */
export const unsplash = {
  hero:
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80",
  wedding:
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
  celebration:
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
  corporate:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
  social:
    "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80",
  about:
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
} as const;

export const weddingPackages = [
  {
    name: "Basics / Highlights",
    priceLabel: "80K",
    featured: false,
    includes: ["Pre-wedding shoot", "Bridal shower", "Marriage proposal"],
    note: "Price label shown exactly as supplied. Currency confirmation is pending.",
  },
  {
    name: "Hotel Glam Up",
    priceLabel: "120K",
    featured: true,
    includes: [
      "Video contents at the hotel only",
      "Outfit detailing video",
      "Transition videos",
      "Contents with family/friends at the hotel",
    ],
    note: "Price label shown exactly as supplied. Currency confirmation is pending.",
  },
  {
    name: "Full Package",
    priceLabel: "200K",
    featured: false,
    includes: [
      "Outfit detailing videos",
      "Transition videos",
      "Contents with bride, groom, family and friends",
      "Guest content",
      "Full-event highlights",
      "Fun moments and raw videos based on request",
    ],
    note: "Price label shown exactly as supplied. Currency confirmation is pending.",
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
