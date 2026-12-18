import Link from "next/link";
import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

export const metadata = {
  title: "Contact | AMAGIFTY",
  description: "Contact AMAGIFTY Visuals & Events on WhatsApp or through social profiles.",
};

export default function ContactPage() {
  const wa = buildWhatsAppUrl(defaultWhatsAppMessage());
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about what you need."
        description="Reach us on WhatsApp for bookings, quotes and general enquiries."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="section section-dark">
        <div className="container">
          <div className="grid-2">
            <div className="stack">
              <h2 className="h3">Direct contact</h2>
              <div className="card">
                <div className="contact-row">
                  <span className="contact-key">Phone / WhatsApp</span>
                  <span className="contact-val">{site.phoneLocal}</span>
                </div>
                <div className="contact-row">
                  <span className="contact-key">Enquiries</span>
                  <span className="contact-val">
                    <a href={wa} target="_blank" rel="noopener noreferrer">Open WhatsApp chat &rarr;</a>
                  </span>
                </div>
                <div className="contact-row">
                  <span className="contact-key">Email</span>
                  <span className="contact-val muted">Not provided &mdash; use WhatsApp</span>
                </div>
              </div>
              <p className="small muted">
                The full international WhatsApp number is not yet confirmed, so the site currently uses a
                prefilled WhatsApp share link. Confirm the number before public launch.
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "0.5rem" }}>
                <Link href="/book-event" className="btn btn-primary">Book an Event</Link>
                <Link href="/request-social-media-quote" className="btn btn-secondary">Request a Social Media Quote</Link>
              </div>
            </div>

            <div className="stack">
              <h2 className="h3">Follow along</h2>
              <div className="social-list">
                <a className="social-link" href={site.socials.instagram} target="_blank" rel="noopener noreferrer">Instagram <span>amagiftyy_visuals_n_events</span></a>
                <a className="social-link" href={site.socials.tiktok} target="_blank" rel="noopener noreferrer">TikTok <span>@amagiftyvisualsnevents</span></a>
                <a className="social-link" href={site.socials.facebook} target="_blank" rel="noopener noreferrer">Facebook <span>Share link</span></a>
                <a className="social-link" href={site.socials.x} target="_blank" rel="noopener noreferrer">X <span>@amagiftyevents</span></a>
              </div>
              <p className="small muted">Social links should be verified before public release.</p>
            </div>
          </div>
        </div>
      </section>
      <CTABand title="Ready when you are." description="Use the floating Chat with us button anywhere on this site." href="/book-event" label="Book an Event" />
    </>
  );
}
