import Image from "next/image";
import Link from "next/link";
import { CTABand } from "@/components/CTABand";
import { PortfolioCard } from "@/components/PortfolioCard";
import { localPortfolio, unsplash } from "@/lib/content";

export default function HomePage() {
  const featured = localPortfolio.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <Image
            src={unsplash.hero}
            alt="Atmospheric event lighting and celebration"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="eyebrow">Visuals &amp; Events</p>
          <h1 className="display">Every moment, beautifully kept.</h1>
          <p className="lead">
            Event coverage, content creation and social media management for weddings,
            celebrations and brands. We turn real moments into stories worth revisiting.
          </p>
          <div className="hero-actions">
            <Link href="/book-event" className="btn btn-primary">Book an Event</Link>
            <Link href="/portfolio" className="btn btn-secondary">Explore Our Work</Link>
          </div>
          <p className="hero-note">
            Preview site &mdash; portfolio approval and final brand details are in progress.
          </p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What we do</p>
            <h2 className="h2">Two ways we help you show up.</h2>
            <p className="lead">
              From the live event to the ongoing story, we cover the moments and the momentum.
            </p>
          </div>
          <div className="grid-2">
            <article className="service-card">
              <div className="service-card-media">
                <Image src={unsplash.celebration} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" />
              </div>
              <div className="service-card-overlay" />
              <div className="service-card-body">
                <p className="card-label">01 &mdash; Event Coverage</p>
                <h3 className="h2" style={{ fontSize: "1.9rem" }}>Event Coverage &amp; Content Creation</h3>
                <p>
                  Weddings, birthdays, showers, proposals, corporate events and other celebrations &mdash;
                  covered with a cinematic eye and delivered as content you can keep and share.
                </p>
                <Link href="/event-coverage" className="btn btn-primary">Explore Event Coverage</Link>
              </div>
            </article>

            <article className="service-card">
              <div className="service-card-media">
                <Image src={unsplash.social} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" />
              </div>
              <div className="service-card-overlay" />
              <div className="service-card-body">
                <p className="card-label">02 &mdash; Social Media</p>
                <h3 className="h2" style={{ fontSize: "1.9rem" }}>Social Media Management</h3>
                <p>
                  Flexible support across Instagram, TikTok, Facebook and X, tailored around what
                  you need. Every engagement is quoted individually.
                </p>
                <Link href="/social-media-management" className="btn btn-secondary">Explore Social Media</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <p className="eyebrow">Selected work</p>
              <h2 className="h2">Moments from the archive.</h2>
              <p className="lead">A small preview while the full portfolio is reviewed.</p>
            </div>
            <Link href="/portfolio" className="btn btn-ghost">View all work &rarr;</Link>
          </div>
          <div className="portfolio-grid">
            {featured.map((item) => <PortfolioCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="grid-3">
            <div className="card">
              <p className="card-label">Made for the moment</p>
              <h3 className="h3">Present, not intrusive</h3>
              <p>We focus on the real moments and the details that make them yours.</p>
            </div>
            <div className="card">
              <p className="card-label">Built for sharing</p>
              <h3 className="h3">Coverage plus content</h3>
              <p>Event coverage and content creation work together so the story keeps moving.</p>
            </div>
            <div className="card">
              <p className="card-label">Start with a conversation</p>
              <h3 className="h3">Clear next steps</h3>
              <p>Tell us what you need and we will confirm availability, scope and quote.</p>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
