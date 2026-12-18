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
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.src} alt={item.alt} loading="lazy" />
        )}
      </Link>
      <div className="portfolio-body">
        <h3><Link href={`/portfolio/${item.slug}`}>{item.title}</Link></h3>
      </div>
    </article>
  );
}
