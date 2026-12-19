import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { PortfolioBrowser } from "@/components/PortfolioBrowser";
import { localPortfolio } from "@/lib/content";

export const metadata = {
  title: "Our Work",
  description: "A look at AMAGIFTY event coverage and content creation.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="MOMENTS WE SHARED."
        description="A collection of celebrations, details, and stories captured with care."
        crumbs={[{ label: "Portfolio" }]}
        imageSrc="/media/portfolio/posters/L10-poster.jpg"
        imageAlt="AMAGIFTY portfolio moment"
      />
      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="container">
          <PortfolioBrowser items={localPortfolio} />
        </div>
      </section>
      <CTABand
        title="Want your story here?"
        description="Tell us about your event and we will shape coverage around it."
        href="/book-event"
        label="Book an Event"
      />
    </>
  );
}
