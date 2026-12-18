import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="We couldn't find that page."
        description="The page you are looking for may have moved or may not exist yet."
      />
      <section className="section section-dark">
        <div className="container stack" style={{ maxWidth: "48rem" }}>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/" className="btn btn-primary">Back to home</Link>
            <Link href="/portfolio" className="btn btn-secondary">See our work</Link>
          </div>
        </div>
      </section>
    </>
  );
}
