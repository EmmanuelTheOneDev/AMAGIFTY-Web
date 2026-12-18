import Image from "next/image";
import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { unsplash } from "@/lib/content";

export const metadata = {
  title: "About | AMAGIFTY",
  description: "Learn about AMAGIFTY Visuals & Events and how we approach coverage and content.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About AMAGIFTY"
        title="We keep the moments that matter."
        description="AMAGIFTY Visuals & Events works across event coverage, content creation and social media management."
        crumbs={[{ label: "About" }]}
      />
      <section className="section section-dark">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div style={{ position: "relative", minHeight: "26rem", border: "1px solid var(--border-dark)" }}>
              <Image src={unsplash.about} alt="Event atmosphere" fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            </div>
            <div className="stack">
              <p className="eyebrow">Our approach</p>
              <h2 className="h2">Real moments, carefully framed.</h2>
              <div className="prose">
                <p>
                  We cover the day as it unfolds &mdash; the people, the details and the energy that make
                  an event your own. The result is content you can revisit, share and keep.
                </p>
                <p>
                  Alongside event coverage, we help individuals and businesses stay present on social
                  media with flexible management shaped around their goals.
                </p>
                <p>
                  Every enquiry is handled directly. Pricing for weddings is shown as supplied; other
                  coverage and social media work is quoted individually.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <div className="grid-3">
            <div className="card"><p className="card-label">Focus</p><h3 className="h3">Moments, not poses</h3><p>We prioritise the real feeling of the day.</p></div>
            <div className="card"><p className="card-label">Reach</p><h3 className="h3">Events and online</h3><p>Coverage on the day, content that continues after.</p></div>
            <div className="card"><p className="card-label">Fit</p><h3 className="h3">Tailored scope</h3><p>We shape coverage and social support around your needs.</p></div>
          </div>
        </div>
      </section>
      <CTABand title="Work with us." description="Start with a conversation and we will take it from there." />
    </>
  );
}
