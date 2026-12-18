import Link from "next/link";
import type { PortfolioItem } from "@/lib/content";

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <article className="portfolio-card">
      <Link href={`/portfolio/${item.slug}`} className="portfolio-media" aria-label={`View ${item.title}`}>
        {item.kind === "video" ? (
          <video
            src={item.src}
            poster={item.poster}
            muted
            playsInline
            loop
            autoPlay
            preload="metadata"
            aria-label={item.alt}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.src} alt={item.alt} loading="lazy" />
        )}
        <span className="portfolio-badge">{item.categoryLabel}</span>
      </Link>
      <div className="portfolio-body">
        <p className="portfolio-meta">{item.source === "local-preview" ? "Preview (approval pending)" : "Reference image"}</p>
        <h3><Link href={`/portfolio/${item.slug}`}>{item.title}</Link></h3>
        <p>{item.description}</p>
      </div>
    </article>
  );
}
