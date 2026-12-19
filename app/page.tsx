import Link from "next/link";
import { CTABand } from "@/components/CTABand";
import { CoverImage } from "@/components/CoverImage";
import { PortfolioCard } from "@/components/PortfolioCard";
import { HomeHero } from "@/components/experience/HomeHero";
import { Reveal } from "@/components/experience/Reveal";
import { localPortfolio } from "@/lib/content";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featured = localPortfolio.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <HomeHero />

      <section className="section section-soft">
        <div className="container">
          <Reveal className="section-head" rootMargin="-15% 0px -15% 0px">
            <p className="eyebrow">What we do</p>
            <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>We help you show up.</h2>
            <p className="lead">
              From the live event to the ongoing story, we cover the moments and the momentum.
            </p>
          </Reveal>
          <div className="grid-2">
            <Reveal as="article" className="service-card spotlight-card" rootMargin="-10% 0px -10% 0px" data-spotlight>
              <div className="service-card-media">
                <CoverImage src="/media/portfolio/posters/L12-poster.jpg" alt="Event coverage moment by AMAGIFTY" width={888} height={1544} sizes="(max-width: 700px) 100vw, 50vw" />
              </div>
              <div className="service-card-overlay" />
              <div className="service-card-body">
                <p className="card-label">Event Coverage</p>
                <h3 className="h2" style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", fontFamily: "var(--font-display), serif", fontWeight: 500 }}>
                  Coverage that feels like the day.
                </h3>
                <p>
                  Weddings, birthdays, showers, proposals, corporate events and celebrations,
                  captured with a cinematic eye and delivered as content you can keep and share.
                </p>
                <Link href="/event-coverage" className="btn btn-primary magnetic" data-magnetic>Explore Event Coverage</Link>
              </div>
            </Reveal>

            <Reveal as="article" className="service-card spotlight-card" rootMargin="-10% 0px -10% 0px" data-spotlight>
              <div className="service-card-media">
                <CoverImage src="/media/portfolio/posters/P03-poster.jpg" alt="Celebration detail captured by AMAGIFTY" width={2160} height={3840} sizes="(max-width: 700px) 100vw, 50vw" />
              </div>
              <div className="service-card-overlay" />
              <div className="service-card-body">
                <p className="card-label">Social Media</p>
                <h3 className="h2" style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", fontFamily: "var(--font-display), serif", fontWeight: 500 }}>
                  The story, after the moment.
                </h3>
                <p>
                  Flexible support across Instagram, TikTok, Facebook and X, tailored around what
                  you need. Every engagement is quoted individually.
                </p>
                <Link href="/social-media-management" className="btn btn-secondary magnetic" data-magnetic>Explore Social Media</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="container">
          <div className="section-head-row">
            <Reveal className="section-head" style={{ marginBottom: 0 }} rootMargin="-15% 0px -15% 0px">
              <p className="eyebrow">Our work</p>
              <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>Moments we shared.</h2>
              <p className="lead">A glimpse into celebrations we&apos;ve had the honour to cover.</p>
            </Reveal>
            <Link href="/portfolio" className="btn btn-ghost">View all work &rarr;</Link>
          </div>
          <div className="portfolio-grid">
            {featured.map((item) => (
              <Reveal key={item.id} as="div" rootMargin="-10% 0px -10% 0px">
                <PortfolioCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark home-experience-cta" aria-label="Enter the experience">
        <div className="home-experience-visual" aria-hidden="true">
          <div className="home-experience-orbit">
            <span className="home-experience-ring home-experience-ring-a" />
            <span className="home-experience-ring home-experience-ring-b" />
            <span className="home-experience-core" />
            <span className="home-experience-node home-experience-node-1" />
            <span className="home-experience-node home-experience-node-2" />
            <span className="home-experience-node home-experience-node-3" />
          </div>
        </div>
        <div className="container home-experience-inner">
          <Reveal className="section-head" style={{ marginBottom: 0 }} rootMargin="-15% 0px -15% 0px">
            <p className="eyebrow">The Experience</p>
            <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>Step inside the story.</h2>
            <p className="lead">
              An immersive space built around real AMAGIFTY moments, with depth, motion, and room to explore.
            </p>
          </Reveal>
          <Link href="/experience" className="home-experience-link magnetic" data-magnetic aria-label="Enter The Experience">
            <span className="home-experience-link-text">Enter The Experience</span>
            <span className="home-experience-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
        </div>
      </section>

      <section className="section section-soft home-signature">
        <div className="container">
          <Reveal className="section-head" rootMargin="-15% 0px -15% 0px">
            <p className="eyebrow">The AMAGIFTY way</p>
            <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>More than coverage.</h2>
          </Reveal>
          <div className="home-signature-list">
            {[
              { num: "01", title: "Present, not intrusive", text: "We blend into the day so the real moments stay real." },
              { num: "02", title: "Built for the afterglow", text: "Coverage and content work together, so the story lives beyond the event." },
              { num: "03", title: "Clear from the first hello", text: "You tell us what matters. We shape the plan, the scope, and the quote around it." },
            ].map((item) => (
              <Reveal key={item.num} className="signature-item spotlight-card" rootMargin="-10% 0px -10% 0px" data-spotlight>
                <span className="signature-num" aria-hidden="true">{item.num}</span>
                <div className="signature-body">
                  <h3 className="signature-title">{item.title}</h3>
                  <p className="signature-text">{item.text}</p>
                </div>
                <span className="signature-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 17 17 7M7 7h10v10"/></svg>
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="container faq-layout">
          <Reveal className="section-head" style={{ marginBottom: 0 }} rootMargin="-15% 0px -15% 0px">
            <p className="eyebrow">Good to know</p>
            <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>Questions, answered.</h2>
            <p className="lead">A few things people usually ask before booking.</p>
          </Reveal>
          <div className="faq-list">
            <details className="faq-item">
              <summary>How does booking work?</summary>
              <div className="faq-body">Send your event details through the booking form or WhatsApp. We confirm availability, scope, and your quote, then take it from there.</div>
            </details>
            <details className="faq-item">
              <summary>How does the payment schedule work?</summary>
              <div className="faq-body">An 80% deposit is due one month before the event. For late bookings (less than a month before), the 80% deposit is due when you accept the quotation. The remaining 20% is due 48 hours before the event.</div>
            </details>
            <details className="faq-item">
              <summary>Do you cover events outside your city?</summary>
              <div className="faq-body">Yes. Location and number of event days can affect the final quote, so share the details and we will confirm.</div>
            </details>
            <details className="faq-item">
              <summary>Do you only do weddings?</summary>
              <div className="faq-body">No. We cover weddings, birthdays, showers, proposals, corporate events, and other celebrations. We also offer social media management.</div>
            </details>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}

