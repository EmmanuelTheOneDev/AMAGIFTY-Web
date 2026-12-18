import Link from "next/link";

export function CTABand({
  title = "Let's make your next event unforgettable.",
  description = "Tell us what you have in mind and we will take it from there.",
  href = "/book-event",
  label = "Book an Event",
  secondary,
}: {
  title?: string;
  description?: string;
  href?: string;
  label?: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <div>
          <h2 className="h2">{title}</h2>
          <p className="lead">{description}</p>
        </div>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link href={href} className="btn btn-primary">{label}</Link>
          {secondary && <Link href={secondary.href} className="btn btn-secondary">{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}
