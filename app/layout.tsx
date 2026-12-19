import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Space_Grotesk } from "next/font/google";
import { BackToTop } from "@/components/experience/BackToTop";
import { CustomCursor } from "@/components/experience/CustomCursor";
import { GlobalEffects } from "@/components/experience/GlobalEffects";
import { RouteWipe } from "@/components/experience/RouteWipe";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-hero",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AMAGIFTY Visuals & Events",
    template: "%s | AMAGIFTY",
  },
  description:
    "Premium event coverage, content creation and social media management. Weddings, celebrations, brands and stories worth keeping.",
  openGraph: {
    title: "AMAGIFTY Visuals & Events",
    description: "Premium event coverage, content creation and social media management.",
    type: "website",
    siteName: "AMAGIFTY Visuals & Events",
    images: [
      {
        url: "/media/og-amagifty.jpg",
        width: 1200,
        height: 630,
        alt: "AMAGIFTY Visuals & Events",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AMAGIFTY Visuals & Events",
    description: "Premium event coverage, content creation and social media management.",
    images: ["/media/og-amagifty.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#121318",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen">
        <a href="#main" className="skip-link">Skip to content</a>
        <RouteWipe />
        <CustomCursor />
        <GlobalEffects />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
