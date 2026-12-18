import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Privacy | AMAGIFTY",
  description: "How this website handles enquiry details.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="How this site handles your details."
        description="This preview website is built around a simple principle: your enquiry details stay under your control."
        crumbs={[{ label: "Privacy" }]}
      />
      <section className="section section-dark">
        <div className="container">
          <div className="prose">
            <h2 className="h3">Enquiry forms</h2>
            <p>
              The event and social media enquiry forms prepare a message in your browser. The site
              does not store those details in a database and does not submit them to a server. You
              review the message, then choose whether to open WhatsApp and send it.
            </p>
            <h2 className="h3">WhatsApp</h2>
            <p>
              When you select a WhatsApp action, you are taken to WhatsApp with a prefilled message.
              WhatsApp&rsquo;s own terms and privacy policy apply once you leave this site. Opening WhatsApp
              does not send a message until you confirm it there.
            </p>
            <h2 className="h3">External links</h2>
            <p>
              Links to social profiles and supplementary imagery open external websites. Their privacy
              practices are controlled by those providers.
            </p>
            <h2 className="h3">Media</h2>
            <p>
              Portfolio previews shown on this site remain subject to owner review and publication consent.
              Original media is not modified by the website.
            </p>
            <h2 className="h3">Questions</h2>
            <p>
              For questions about an enquiry or media use, contact AMAGIFTY directly via the WhatsApp
              action available throughout this site.
            </p>
            <p className="small muted">
              Final legal wording and any analytics/cookie disclosures must be approved by the owner before public launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
