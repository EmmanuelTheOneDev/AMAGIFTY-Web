import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="THIS PAGE DRIFTED OFF."
        description="The page you are looking for may have moved or may not exist yet."
        imageSrc="/media/portfolio/posters/P01-poster.jpg"
        imageAlt="AMAGIFTY event moment"
      />
      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="container stack" style={{ maxWidth: "48rem" }}>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/" className="btn btn-primary magnetic" data-magnetic>Back to home</Link>
            <Link href="/portfolio" className="btn btn-secondary magnetic" data-magnetic>See our work</Link>
          </div>
        </div>
      </section>
    </>
  );
}
