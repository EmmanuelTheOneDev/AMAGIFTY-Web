import Link from "next/link";
import { notFound } from "next/navigation";
import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { localPortfolio } from "@/lib/content";

export function generateStaticParams() {
  return localPortfolio.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = localPortfolio.find((p) => p.slug === slug);
  if (!item) return { title: "Work not found | AMAGIFTY" };
  return { title: `${item.title} | AMAGIFTY`, description: item.description };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = localPortfolio.find((p) => p.slug === slug);
  if (!item) notFound();

  const related = localPortfolio.filter((p) => p.slug !== slug && p.category === item.category).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={item.categoryLabel}
        title={item.title}
        description="Local preview asset awaiting owner review and publication approval."
        crumbs={[{ label: "Portfolio", href: "/portfolio" }, { label: item.title }]}
      />
      <section className="section section-dark">
        <div className="container">
          <div className="stack-lg">
            <div style={{ border: "1px solid var(--border-dark)", background: "#0d1018", aspectRatio: "16 / 9", maxHeight: "70vh" }}>
              <video
                src={item.src}
                poster={item.poster}
                controls
                playsInline
                preload="none"
                aria-label={item.alt}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              >
                Your browser does not support embedded video.
              </video>
            </div>
            <div className="grid-2">
              <div className="stack">
                <h2 className="h3">About this preview</h2>
                <p className="muted">{item.description}</p>
                {item.location && <p className="small muted">Location from filename: {item.location}</p>}
                <p className="small" style={{ color: "#9aa3b8" }}>
                  Source: owner-supplied local video. Original filename info is kept in the portfolio inventory.
                  Do not treat this as an approved public case study.
                </p>
              </div>
              <div className="stack">
                <Link href="/book-event" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>
                  Book Similar Coverage
                </Link>
                {related.length > 0 && (
                  <div className="stack" style={{ marginTop: "1rem" }}>
                    <p className="card-label">More in this category</p>
                    {related.map((r) => (
                      <Link key={r.id} href={`/portfolio/${r.slug}`} className="nav-link">{r.title}</Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}
