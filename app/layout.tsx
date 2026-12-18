import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AMAGIFTY Visuals & Events",
    template: "%s | AMAGIFTY",
  },
  description: "Premium event coverage, content creation and social media management.",
  openGraph: {
    title: "AMAGIFTY Visuals & Events",
    description: "Premium event coverage, content creation and social media management.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#080A10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="min-h-screen">
        <a href="#main" className="sr-only">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
