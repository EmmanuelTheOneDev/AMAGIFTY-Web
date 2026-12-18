import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { SocialQuoteForm } from "@/components/SocialQuoteForm";

export const metadata = {
  title: "Request a Social Media Quote | AMAGIFTY",
  description: "Request a custom social media management quote from AMAGIFTY.",
};

export default function SocialQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Custom quote"
        title="Request a social media quote."
        description="Choose your platforms, tell us what you need, and review the WhatsApp message before sending."
        crumbs={[{ label: "Social Media Management", href: "/social-media-management" }, { label: "Request a Quote" }]}
      />
      <section className="section section-dark">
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
