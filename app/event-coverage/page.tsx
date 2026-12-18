import Image from "next/image";
import Link from "next/link";
import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { PackageCard } from "@/components/PackageCard";
import { addOns, eventTypes, unsplash, weddingPackages } from "@/lib/content";

export const metadata = {
  title: "Event Coverage & Content Creation | AMAGIFTY",
  description: "Wedding packages, event coverage and content creation by AMAGIFTY Visuals & Events.",
};

export default function EventCoveragePage() {
  return (
    <>
      <PageHero
        eyebrow="Event Coverage & Content Creation"
        title="Be there for every moment that matters."
        description="From the quiet details to the big entrances, we cover events and create content that keeps the feeling alive long after the day ends."
        crumbs={[{ label: "Event Coverage" }]}
      />

      <section className="section section-dark">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div className="stack">
              <p className="eyebrow">What we cover</p>
              <h2 className="h2">Weddings, celebrations and corporate events.</h2>
              <p className="lead">
                Our event work spans weddings, birthdays, bridal and baby showers, anniversaries,
                proposals, corporate events and other celebrations. If your event is different, tell us &mdash;
                we will shape coverage around it.
              </p>
              <ul className="grid-2" style={{ gap: "0.6rem 1.5rem", marginTop: "0.5rem" }}>
                {eventTypes.map((type) => <li key={type} className="check-item"><span>{type}</span></li>)}
              </ul>
              <p><Link href="/book-event" className="btn btn-primary">Book Your Event</Link></p>
            </div>
            <div style={{ position: "relative", minHeight: "24rem", border: "1px solid var(--border-dark)" }}>
              <Image src={unsplash.wedding} alt="Wedding celebration atmosphere" fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      <section id="weddings" className="section section-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Wedding packages</p>
            <h2 className="h2">Choose the coverage that fits your day.</h2>
            <p className="lead">
              The three packages below are shown exactly as supplied. Location and number of event
              days can affect the final quote. Other events are custom-quoted.
            </p>
          </div>
          <div className="grid-3">
            {weddingPackages.map((pkg) => <PackageCard key={pkg.name} pkg={pkg} />)}
          </div>
          <div className="notice" style={{ marginTop: "2rem" }}>
            <strong>About pricing:</strong> the labels <code>80K</code>, <code>120K</code> and <code>200K</code>
            {" "}are shown without a currency symbol because the currency has not yet been confirmed.
            No total is calculated on this site.
          </div>
        </div>
      </section>

      <section id="other-events" className="section section-dark">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Other events</p>
            <h2 className="h2">Celebrations of every kind.</h2>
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
          <p style={{ marginTop: "2rem" }}><Link href="/book-event" className="btn btn-primary">Request Custom Coverage</Link></p>
        </div>
      </section>

      <section id="add-ons" className="section section-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Optional extras</p>
            <h2 className="h2">Add-ons to shape your coverage.</h2>
            <p className="lead">Select anything you are interested in on the enquiry form. No add-on prices are published or calculated.</p>
          </div>
          <div className="grid-3">
            {addOns.map((addon) => (
              <div className="card" key={addon}>
                <h3 className="h3">{addon}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="payment" className="section section-dark">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Payment schedule</p>
            <h2 className="h2">How booking payments work.</h2>
            <p className="lead">
              These terms are confirmed by AMAGIFTY. Payments are arranged directly with AMAGIFTY —
              this website does not collect payments or process deposits online.
            </p>
          </div>
          <div className="grid-3">
            <div className="card">
              <p className="card-label">Deposit</p>
              <h3 className="h3">80% one month before</h3>
              <p>An 80% deposit is due one month before the event.</p>
            </div>
            <div className="card">
              <p className="card-label">Late bookings</p>
              <h3 className="h3">80% on acceptance</h3>
              <p>
                If you book less than one month before the event, the 80% deposit is due immediately
                after you accept the quotation.
              </p>
            </div>
            <div className="card">
              <p className="card-label">Balance</p>
              <h3 className="h3">20% before the event</h3>
              <p>The remaining 20% is due 48 hours before the event.</p>
            </div>
          </div>

          <div className="faq-list" style={{ marginTop: "2rem" }}>
            <details className="faq-item">
              <summary>Do prices change by location or number of event days?</summary>
              <div className="faq-body">
                Yes. Location and number of event days can affect the final quote. The displayed
                80K, 120K and 200K labels are the catalogue packages — confirm your final quote
                directly with AMAGIFTY.
              </div>
            </details>
            <details className="faq-item">
              <summary>Can I pay through this website?</summary>
              <div className="faq-body">
                No. There is no payment gateway or online deposit collection. Payment arrangements
                are confirmed directly through WhatsApp after your enquiry.
              </div>
            </details>
            <details className="faq-item">
              <summary>What about cancellation or postponement terms?</summary>
              <div className="faq-body">
                Those terms are still being confirmed by AMAGIFTY and are deliberately not published
                as final wording here. Ask directly on WhatsApp for the current terms.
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
