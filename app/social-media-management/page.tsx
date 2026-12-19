import { CoverImage } from "@/components/CoverImage";
import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { socialPlatforms } from "@/lib/content";

export const metadata = {
  title: "Social Media Management",
  description: "Flexible social media management across Instagram, TikTok, Facebook and X.",
  alternates: { canonical: "/social-media-management" },
};

const steps = [
  { num: "01", title: "Share your goals", text: "Tell us what you want to grow, where you want to show up, and the tone that feels like you." },
  { num: "02", title: "Shape the plan", text: "We map the platforms, content rhythm, and support around your real needs." },
  { num: "03", title: "Show up consistently", text: "Your story stays active, polished, and true to your voice while you focus on the work." },
];

export default function SocialMediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Social Media Management"
        title="KEEP THE STORY GOING."
        description="Flexible social media support shaped around your goals, your platforms, and the way you want to show up."
        crumbs={[{ label: "Social Media Management" }]}
        imageSrc="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Social media content creation"
      />

      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div className="stack">
              <p className="eyebrow">Where we work</p>
              <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>The platforms that matter to you.</h2>
              <p className="lead">
                Pick the platforms you want support with. We tailor the work around what you actually need.
              </p>
              <div className="grid-2" style={{ gap: "0.75rem" }}>
                {socialPlatforms.map((p) => (
                  <div className="card" key={p}><h3 className="h3">{p}</h3></div>
                ))}
              </div>
            </div>
            <div style={{ position: "relative", minHeight: "26rem", overflow: "hidden", background: "#1a1a1d" }}>
              <CoverImage src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80" alt="Creative social media workspace" width={1200} height={800} sizes="(max-width: 700px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>A simple flow, built around you.</h2>
          </div>
          <div className="process-list">
            {steps.map((step) => (
              <div className="process-item" key={step.num}>
                <div className="process-num">{step.num}</div>
                <div className="process-body">
                  <h3 className="h3">{step.title}</h3>
                  <p className="muted">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Need help with your accounts?"
        description="Tell us which platforms you want to focus on and what support you need."
        href="/request-social-media-quote"
        label="Request a Quote"
        secondary={{ href: "/portfolio", label: "See Our Work" }}
      />
    </>
  );
}