import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { SocialQuoteForm } from "@/components/SocialQuoteForm";

export const metadata = {
  title: "Request a Social Media Quote",
  description: "Request a custom social media management quote from AMAGIFTY.",
  alternates: { canonical: "/request-social-media-quote" },
};

export default function SocialQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Custom quote"
        title="LET'S PLAN YOUR PRESENCE."
        description="Choose your platforms, tell us what you need, and review the WhatsApp message before sending."
        crumbs={[{ label: "Social Media Management", href: "/social-media-management" }, { label: "Request a Quote" }]}
        imageSrc="/media/portfolio/posters/L10-poster.jpg"
        imageAlt="Event atmosphere"
      />
      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="container"><SocialQuoteForm /></div>
      </section>
      <CTABand
        title="Have an event coming up instead?"
        description="Explore event coverage and wedding packages."
        href="/event-coverage"
        label="Event Coverage"
      />
    </>
  );
}
