import Link from "next/link";
import { CTABand } from "@/components/CTABand";
import { CoverImage } from "@/components/CoverImage";
import { PageHero } from "@/components/PageHero";
import { PackageCard } from "@/components/PackageCard";
import { addOns, eventTypes, weddingPackages } from "@/lib/content";

export const metadata = {
  title: "Event Coverage & Content Creation",
  description: "Wedding packages, event coverage and content creation by AMAGIFTY Visuals & Events.",
  alternates: { canonical: "/event-coverage" },
};

export default function EventCoveragePage() {
  return (
    <>
      <PageHero
        eyebrow="Event Coverage & Content Creation"
        title="BE THERE FOR EVERY MOMENT."
        description="From the quiet details to the big entrances, we capture the feeling of the day and shape it into something you can keep."
        crumbs={[{ label: "Event Coverage" }]}
        imageSrc="/media/portfolio/posters/L12-poster.jpg"
        imageAlt="Wedding celebration"
      />

      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div className="stack">
              <p className="eyebrow">What we cover</p>
              <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>Weddings, celebrations and corporate events.</h2>
              <p className="lead">
                Our event work spans weddings, birthdays, bridal and baby showers, anniversaries,
                proposals, corporate events and other celebrations. If your event is different, tell us,
                we will shape coverage around it.
              </p>
              <ul className="grid-2" style={{ gap: "0.6rem 1.5rem", marginTop: "0.5rem" }}>
                {eventTypes.map((type) => <li key={type} className="check-item"><span>{type}</span></li>)}
              </ul>
              <p><Link href="/book-event" className="btn btn-primary magnetic" data-magnetic>Book Your Event</Link></p>
            </div>
            <div style={{ position: "relative", minHeight: "24rem", overflow: "hidden", background: "#1a1a1d" }}>
              <CoverImage src="/media/portfolio/posters/L01-poster.jpg" alt="Celebration atmosphere" width={1080} height={1920} sizes="(max-width: 700px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      <section id="weddings" className="section section-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Wedding packages</p>
            <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>Choose the coverage that fits your day.</h2>
            <p className="lead">
              Three wedding packages to start from. Location and number of event days can affect the final quote. Other events are custom quoted.
            </p>
          </div>
          <div className="grid-3">
            {weddingPackages.map((pkg) => <PackageCard key={pkg.name} pkg={pkg} />)}
          </div>
        </div>
      </section>

      <section id="other-events" className="section" style={{ background: "var(--paper)" }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Other events</p>
            <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>Celebrations of every kind.</h2>
            <p className="lead">
              Packages, prices and exact deliverables for non-wedding events are not published.
              Send the details and we will prepare a custom quote.
            </p>
          </div>
          <div className="grid-3">
            {(["Birthday", "Bridal shower", "Baby shower", "Anniversary", "Proposal", "Corporate event"] as const).map((name) => (
              <div className="card" key={name}>
                <p className="card-label">Custom quote</p>
                <h3 className="h3">{name}</h3>
                <p>Tell us about the day and what you would like captured.</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "2rem" }}><Link href="/book-event" className="btn btn-primary magnetic" data-magnetic>Request Custom Coverage</Link></p>
        </div>
      </section>

      <section id="add-ons" className="section section-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Optional extras</p>
            <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>Make it even more yours.</h2>
            <p className="lead">Add any of these when you enquire. We will shape the details around your day.</p>
          </div>
          <div className="extras-grid">
            {addOns.map((addon, i) => (
              <div className="extra-item" key={addon}>
                <span className="extra-index" aria-hidden="true">0{i + 1}</span>
                <span className="extra-name">{addon}</span>
                <span className="extra-mark" aria-hidden="true">+</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section" style={{ background: "var(--paper)" }}>
        <div className="container faq-layout">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">Good to know</p>
            <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>Questions, answered.</h2>
            <p className="lead">A few things people usually ask before booking.</p>
          </div>
          <div className="faq-list">
            <details className="faq-item">
              <summary>How does the payment schedule work?</summary>
              <div className="faq-body">
                An 80% deposit is due one month before the event. If you book less than one month before the event, the 80% deposit is due immediately after you accept the quotation. The remaining 20% is due 48 hours before the event. Payments are arranged directly with AMAGIFTY.
              </div>
            </details>
            <details className="faq-item">
              <summary>Can I pay through this website?</summary>
              <div className="faq-body">
                No. There is no online payment on this site. Payment arrangements are confirmed directly through WhatsApp after your enquiry.
              </div>
            </details>
            <details className="faq-item">
              <summary>Do prices change by location or number of event days?</summary>
              <div className="faq-body">
                Yes. Location and number of event days can affect the final quote. Confirm your final quote directly with AMAGIFTY.
              </div>
            </details>
            <details className="faq-item">
              <summary>What about cancellation or postponement?</summary>
              <div className="faq-body">
                Cancellation and postponement terms are confirmed directly with AMAGIFTY. Ask on WhatsApp for the current terms.
              </div>
            </details>
          </div>
        </div>
      </section>

      <CTABand
        title="Ready to talk about your event?"
        description="Share a few details and we will continue the conversation on WhatsApp."
      />
    </>
  );
}

