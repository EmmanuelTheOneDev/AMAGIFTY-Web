"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CoverImage } from "@/components/CoverImage";
import { useInView, useIsMobile, usePrefersReducedMotion, useWebGLSupport } from "./useMediaPrefs";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGLSupport();
  const mobile = useIsMobile();
  const inView = useInView(ref);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(r.height, 1)));
      setProgress(p);
    };
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const layers = [
    { src: "/media/portfolio/posters/L12-poster.jpg", alt: "Wedding moment", className: "home-hero-layer home-hero-layer-a", speed: 0.18 },
    { src: "/media/portfolio/posters/P03-poster.jpg", alt: "Event detail", className: "home-hero-layer home-hero-layer-b", speed: -0.12 },
    { src: "/media/portfolio/posters/L01-poster.jpg", alt: "Celebration", className: "home-hero-layer home-hero-layer-c", speed: 0.28 },
  ];

  return (
    <section className="home-hero" ref={ref} aria-label="AMAGIFTY hero">
      <div className="home-hero-bg" aria-hidden="true">
        {layers.map((l) => (
          <div
            key={l.src}
            className={l.className}
            style={reduced ? undefined : { transform: `translate3d(0, ${progress * l.speed * 120}px, 0) scale(${1.04 + progress * 0.02})` }}
          >
            <CoverImage src={l.src} alt={l.alt} width={1080} height={1920} priority sizes="60vw" />
          </div>
        ))}
        <div className="home-hero-bg-scrim" />
      </div>

      <div className="home-hero-canvas" aria-hidden="true">
        {webgl ? <HeroScene progress={progress} reduced={reduced} active={inView} mobile={mobile} /> : null}
      </div>

      <div className="container home-hero-content">
        <p className="home-hero-kicker">
          <span className="home-hero-kicker-line" />
          <span>AMAGIFTY VISUALS &amp; EVENTS</span>
        </p>

        <h1 className="home-hero-title" aria-label="Moments worth keeping.">
          <span className="home-hero-line">
            <span className="home-hero-word" style={{ animationDelay: "0.05s" }}>MOMENTS</span>
          </span>{" "}
          <span className="home-hero-line">
            <span className="home-hero-word home-hero-word-outline" style={{ animationDelay: "0.18s" }}>WORTH</span>{" "}
            <span className="home-hero-word" style={{ animationDelay: "0.28s" }}>KEEPING.</span>
          </span>
        </h1>

        <div className="home-hero-bottom">
          <p className="home-hero-lead">
            Event coverage, content creation and social media management, built around the feeling of the day and the story after it.
          </p>
          <div className="home-hero-actions">
            <Link href="/book-event" className="btn btn-primary magnetic" data-magnetic>Book an Event</Link>
            <Link href="/experience" className="btn btn-secondary magnetic" data-magnetic>Enter The Experience</Link>
          </div>
        </div>

        <div className="home-hero-meta" aria-hidden="true">
          <span>Weddings</span>
          <span className="home-hero-meta-dot" />
          <span>Celebrations</span>
          <span className="home-hero-meta-dot" />
          <span>Brands</span>
        </div>
      </div>
    </section>
  );
}

