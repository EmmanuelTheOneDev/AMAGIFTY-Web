import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { PortfolioBrowser } from "@/components/PortfolioBrowser";
import { localPortfolio } from "@/lib/content";

export const metadata = {
  title: "Our Work | AMAGIFTY",
  description: "A preview of AMAGIFTY event coverage and content creation work.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="A look at the archive."
        description="These are local preview assets supplied for review. Final public selection and publication permissions are still pending."
        crumbs={[{ label: "Portfolio" }]}
      />
      <section className="section section-dark">
        <div className="container">
          <div className="notice" style={{ marginBottom: "2rem" }}>
            <strong>Preview status:</strong> work shown here is awaiting owner visual review and public-use
            consent. No item is approved for publication yet. Videos play muted on hover/tap.
          </div>
          <PortfolioBrowser items={localPortfolio} />
        </div>
      </section>
      <CTABand
        title="See something you like?"
        description="Tell us about your event and we will shape coverage around it."
        href="/book-event"
        label="Book an Event"
      />
    </>
  );
}
