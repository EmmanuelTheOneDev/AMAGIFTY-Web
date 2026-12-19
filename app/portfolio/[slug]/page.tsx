import Link from "next/link";
import { notFound } from "next/navigation";
import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { localPortfolio } from "@/lib/content";
import { smallPoster } from "@/lib/media";

export function generateStaticParams() {
  return localPortfolio.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = localPortfolio.find((p) => p.slug === slug);
  if (!item) return { title: "Work not found", alternates: { canonical: `/portfolio/${slug}` } };
  return { title: item.title, description: item.description, alternates: { canonical: `/portfolio/${item.slug}` } };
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
        title={item.title.toUpperCase()}
        description="A closer look at this moment."
        crumbs={[{ label: "Portfolio", href: "/portfolio" }, { label: item.title }]}
        imageSrc={item.poster}
        imageAlt={item.alt}
      />
      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="container">
          <div className="stack-lg">
            <div style={{ background: "#121318", aspectRatio: "16 / 9", maxHeight: "72vh", overflow: "hidden" }}>
              <video
                src={item.src}
                poster={smallPoster(item.poster)}
                width={406}
                height={720}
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
                <p className="eyebrow">The moment</p>
                <h2 className="h3" style={{ fontFamily: "var(--font-display), serif", fontWeight: 500 }}>{item.title}</h2>
                <p className="muted">{item.description}</p>
              </div>
              <div className="stack">
                <Link href="/book-event" className="btn btn-primary magnetic" data-magnetic style={{ alignSelf: "flex-start" }}>
                  Book Similar Coverage
                </Link>
                {related.length > 0 && (
                  <div className="stack" style={{ marginTop: "1rem" }}>
                    <p className="card-label">More like this</p>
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