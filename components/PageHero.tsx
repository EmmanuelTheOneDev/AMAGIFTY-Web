"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useInView, useIsMobile, usePrefersReducedMotion, useWebGLSupport } from "@/components/experience/useMediaPrefs";

const PageHeroScene = dynamic(() => import("@/components/experience/PageHeroScene"), { ssr: false });

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs = [],
  imageSrc,
  imageAlt = "",
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  crumbs?: { label: string; href?: string }[];
  imageSrc?: string;
  imageAlt?: string;
  align?: "left" | "center";
}) {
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
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className={`page-hero page-hero-animated ${align === "center" ? "page-hero-center" : ""}`} ref={ref}>
      <div className="page-hero-bg" aria-hidden="true">
        {imageSrc ? (
          <div className="page-hero-bg-image" style={reduced ? undefined : { transform: `translate3d(0, ${progress * 60}px, 0) scale(${1.06 + progress * 0.04})` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageSrc} alt={imageAlt} />
          </div>
        ) : (
          <div className="page-hero-bg-fallback" />
        )}
        <div className="page-hero-bg-scrim" />
        <div className="page-hero-gridlines" />
      </div>
      <div className="page-hero-canvas" aria-hidden="true">
        {webgl ? <PageHeroScene progress={progress} reduced={reduced} active={inView} mobile={mobile} /> : null}
      </div>

      <div className="container page-hero-inner">
        {crumbs.length > 0 && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map((c, i) => (
              <span key={i}>
                <span aria-hidden="true"> / </span>
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <p className="eyebrow page-hero-anim" style={{ animationDelay: "0.02s" }}>{eyebrow}</p>
        <h1 className="page-hero-title page-hero-anim" style={{ animationDelay: "0.12s" }}>{title}</h1>
        {description && <p className="lead page-hero-lead page-hero-anim" style={{ animationDelay: "0.24s" }}>{description}</p>}
      </div>
    </section>
  );
}

