import Link from "next/link";
import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

export const metadata = {
  title: "Contact",
  description: "Contact AMAGIFTY Visuals & Events on WhatsApp or through social profiles.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const wa = buildWhatsAppUrl(defaultWhatsAppMessage());
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="LET'S MAKE SOMETHING WORTH KEEPING."
        description="Reach out for bookings, quotes, or a simple conversation about what you have in mind."
        crumbs={[{ label: "Contact" }]}
        imageSrc="/media/portfolio/posters/L07-poster.jpg"
        imageAlt="Event atmosphere"
      />
      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="container contact-layout">
          <div className="contact-main">
            <p className="eyebrow">Start here</p>
            <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500, marginBottom: "1rem" }}>Tell us about your day.</h2>
            <p className="lead" style={{ marginBottom: "2rem" }}>
              The quickest way to reach us is WhatsApp. Share a few details and we&apos;ll take it from there.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary magnetic" data-magnetic>Chat on WhatsApp</a>
              <Link href="/book-event" className="btn btn-secondary magnetic" data-magnetic>Book an Event</Link>
            </div>

            <div className="contact-details">
              <div className="contact-detail-row">
                <span className="contact-detail-label">WhatsApp</span>
                <a className="contact-detail-value" href={wa} target="_blank" rel="noopener noreferrer">Start a conversation &rarr;</a>
              </div>
              <div className="contact-detail-row">
                <span className="contact-detail-label">Social quote</span>
                <Link className="contact-detail-value" href="/request-social-media-quote">Request social media management &rarr;</Link>
              </div>
            </div>
          </div>

          <div className="contact-side">
            <p className="eyebrow">Follow the work</p>
            <div className="social-list">
              <a className="social-link" href={site.socials.instagram} target="_blank" rel="noopener noreferrer"><span>Instagram</span><span aria-hidden="true">&nearr;</span></a>
              <a className="social-link" href={site.socials.tiktok} target="_blank" rel="noopener noreferrer"><span>TikTok</span><span aria-hidden="true">&nearr;</span></a>
              <a className="social-link" href={site.socials.facebook} target="_blank" rel="noopener noreferrer"><span>Facebook</span><span aria-hidden="true">&nearr;</span></a>
              <a className="social-link" href={site.socials.x} target="_blank" rel="noopener noreferrer"><span>X</span><span aria-hidden="true">&nearr;</span></a>
            </div>
          </div>
        </div>
      </section>
      <CTABand title="Ready when you are." description="Every great story starts with a message." href="/book-event" label="Book an Event" />
    </>
  );
}
