import { CTABand } from "@/components/CTABand";
import { CoverImage } from "@/components/CoverImage";
import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "About",
  description: "Learn about AMAGIFTY Visuals & Events and how we approach coverage and content.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About AMAGIFTY"
        title="WE KEEP THE MOMENTS THAT MATTER."
        description="Event coverage, content creation and social media management, shaped around real people and real celebrations."
        crumbs={[{ label: "About" }]}
        imageSrc="/media/portfolio/posters/L12-poster.jpg"
        imageAlt="AMAGIFTY event moment"
      />

      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="container about-layout">
          <div className="about-image-wrap">
            <div className="about-image-main">
              <CoverImage src="/media/portfolio/posters/P03-poster.jpg" alt="Event details captured by AMAGIFTY" width={2160} height={3840} sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
            <div className="about-image-inset">
              <CoverImage src="/media/portfolio/posters/L01-poster.jpg" alt="Celebration moment" width={1080} height={1920} sizes="220px" />
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">Our approach</p>
            <h2 className="h2" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500, maxWidth: "14ch" }}>Real moments, carefully framed.</h2>
            <div className="prose">
              <p>
                We cover the day as it unfolds, the people, the details and the energy that make
                an event your own. The result is content you can revisit, share and keep.
              </p>
              <p>
                Alongside event coverage, we help individuals and businesses stay present on social
                media with flexible management shaped around their goals.
              </p>
              <p>
                Every enquiry is handled directly. We listen first, then shape the coverage and content around what matters most to you.
              </p>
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

