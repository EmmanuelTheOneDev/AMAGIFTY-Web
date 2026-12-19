import { CTABand } from "@/components/CTABand";
import { EventEnquiryForm } from "@/components/EventEnquiryForm";
import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Book an Event",
  description: "Tell AMAGIFTY about your event and continue the enquiry on WhatsApp.",
  alternates: { canonical: "/book-event" },
};

export default function BookEventPage() {
  return (
    <>
      <PageHero
        eyebrow="Event enquiry"
        title="TELL US ABOUT YOUR DAY."
        description="A few details help us understand what you need. You review the message before sending it to us on WhatsApp."
        crumbs={[{ label: "Event Coverage", href: "/event-coverage" }, { label: "Book an Event" }]}
        imageSrc="/media/portfolio/posters/L13-poster.jpg"
        imageAlt="Event celebration"
      />
      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="container">
          <EventEnquiryForm />
        </div>
      </section>
      <CTABand
        title="Prefer to just chat?"
        description="Use the floating Chat with us button anywhere on the site, or reach us on the contact page."
        href="/contact"
        label="Contact Details"
      />
    </>
  );
}
