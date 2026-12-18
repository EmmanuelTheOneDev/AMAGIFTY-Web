import Image from "next/image";
import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { socialPlatforms, unsplash } from "@/lib/content";

export const metadata = {
  title: "Social Media Management | AMAGIFTY",
  description: "Flexible social media management across Instagram, TikTok, Facebook and X.",
};

export default function SocialMediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Social Media Management"
        title="Keep the story going after the moment."
        description="Flexible social media support shaped around your goals, your platforms and the way you want to work."
        crumbs={[{ label: "Social Media Management" }]}
      />

      <section className="section section-dark">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div className="stack">
              <p className="eyebrow">Where we work</p>
              <h2 className="h2">The platforms that matter to you.</h2>
              <p className="lead">
                Select the platforms you want support with. Every engagement is quoted individually
                around the work you actually need.
              </p>
              <div className="grid-2" style={{ gap: "0.75rem" }}>
                {socialPlatforms.map((p) => (
                  <div className="card" key={p}><h3 className="h3">{p}</h3></div>
                ))}
              </div>
            </div>
            <div style={{ position: "relative", minHeight: "24rem", border: "1px solid var(--border-dark)" }}>
              <Image src={unsplash.social} alt="Social media content planning" fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2 className="h2">Flexible arrangements, clear expectations.</h2>
          </div>
          <div className="grid-3">
            <div className="card">
              <p className="card-label">01</p>
              <h3 className="h3">Tell us your goals</h3>
              <p>Choose your platforms and describe what you need help with.</p>
            </div>
            <div className="card">
              <p className="card-label">02</p>
              <h3 className="h3">Get a custom quote</h3>
              <p>We discuss scope and working arrangement before anything starts.</p>
            </div>
            <div className="card">
              <p className="card-label">03</p>
              <h3 className="h3">Keep creating</h3>
              <p>Your content and accounts stay consistent with your voice.</p>
            </div>
          </div>
          <div className="notice" style={{ marginTop: "2rem" }}>
            <strong>Pricing:</strong> social media management is custom-quoted. No fixed package price is published.
          </div>
        </div>
      </section>

      <CTABand
        title="Need help with your accounts?"
        description="Request a quote and tell us which platforms you want to focus on."
        href="/request-social-media-quote"
        label="Request a Quote"
        secondary={{ href: "/portfolio", label: "See Our Work" }}
      />
    </>
  );
}
