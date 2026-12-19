"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CoverImage } from "@/components/CoverImage";
import { usePrefersReducedMotion } from "@/components/experience/useMediaPrefs";
import { smallPoster } from "@/lib/media";
import type { PortfolioItem } from "@/lib/content";

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduced) {
      video.pause();
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setVideoSrc((prev) => prev ?? item.src));
      return () => window.cancelAnimationFrame(id);
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const mobile = typeof window !== "undefined" && window.matchMedia("(max-width: 700px)").matches;
            setVideoSrc((prev) => prev ?? (mobile && item.mobileSrc ? item.mobileSrc : item.src));
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { rootMargin: "120px 0px", threshold: 0.15 }
    );
    obs.observe(video);
    return () => {
      obs.disconnect();
      video.pause();
    };
  }, [item.mobileSrc, item.src, reduced]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;
    video.load();
    if (!reduced) video.play().catch(() => {});
  }, [videoSrc, reduced]);

  return (
    <article className="portfolio-card">
      <Link href={`/portfolio/${item.slug}`} className="portfolio-media" aria-label={`View ${item.title}`}>
        {item.kind === "video" ? (
          <video
            ref={videoRef}
            src={videoSrc ?? undefined}
            poster={smallPoster(item.poster)}
            width={406}
            height={720}
            muted
            playsInline
            loop
            preload="none"
          />
        ) : (
          <CoverImage src={item.src} alt={item.alt} width={1080} height={1920} sizes="(max-width: 700px) 100vw, 33vw" />
        )}
      </Link>
      <div className="portfolio-body">
        <h3><Link href={`/portfolio/${item.slug}`}>{item.title}</Link></h3>
      </div>
    </article>
  );
}
