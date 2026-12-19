import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Privacy",
  description: "How this website handles enquiry details.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="YOUR DETAILS, YOUR CONTROL."
        description="This website is built around a simple principle: your enquiry details stay in your hands."
        crumbs={[{ label: "Privacy" }]}
        imageSrc="/media/portfolio/posters/P02-poster.jpg"
        imageAlt="Event atmosphere"
      />
      <section className="section" style={{ background: "var(--paper)" }}>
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
              is your explicit choice.
            </p>
            <h2 className="h3">Portfolio media</h2>
            <p>
              Portfolio media shown on this site is used with care. External reference images may be used as placeholders during design.
            </p>
            <h2 className="h3">Analytics</h2>
            <p>
              No analytics or advertising trackers are added. If analytics are added
              later, this page should be updated before launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

