export const site = {
  name: "AMAGIFTY Visuals & Events",
  shortName: "AMAGIFTY",
  description:
    "Premium event coverage, content creation, and social media management for weddings, celebrations, brands, and individuals.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // Local number supplied by owner. Full international WhatsApp format is OPEN (do not guess country code).
  phoneLocal: "08143031363",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  email: "", // OPEN - no email supplied
  socials: {
    instagram: "https://www.instagram.com/amagiftyy_visuals_n_events/",
    tiktok: "https://www.tiktok.com/@amagiftyvisualsnevents",
    facebook: "https://www.facebook.com/share/152iNSFniNU/",
    x: "https://x.com/amagiftyevents",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "The Experience", href: "/experience" },
    { label: "Event Coverage", href: "/event-coverage" },
    { label: "Social Media", href: "/social-media-management" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
