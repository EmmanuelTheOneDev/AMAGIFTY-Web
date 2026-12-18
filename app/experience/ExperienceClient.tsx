"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { localPortfolio } from "@/lib/content";
import { useFinePointer, usePrefersReducedMotion, useWebGLSupport } from "@/components/experience/useMediaPrefs";
import { Reveal } from "@/components/experience/Reveal";

const ExperienceScene = dynamic(() => import("@/components/experience/ExperienceScene"), { ssr: false });
const JourneyScene = dynamic(() => import("@/components/experience/JourneyScene"), { ssr: false });

export default function ExperienceClient() {
  const reduced = usePrefersReducedMotion();
  const fine = useFinePointer();
  const webgl = useWebGLSupport();
  const [scrollP, setScrollP] = useState(0);
  const [journeyP, setJourneyP] = useState(0);
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [shuffleItems, setShuffleItems] = useState(() => localPortfolio.slice(0, 6));
  const [shuffleAnnounce, setShuffleAnnounce] = useState("");
  const [, setOrbitAngle] = useState(0);
  const [orbitDragging, setOrbitDragging] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const orbitPointer = useRef<{id:number; x:number; startAngle:number} | null>(null);
  const orbitAngleRef = useRef(0);
  const orbitRaf = useRef(0);
  const scrollAnchorRef = useRef<HTMLDivElement>(null);

  // Hero scroll progress (technique 1, 3, 12 driver)
  useEffect(() => {
    const onScroll = () => {
      const hero = heroRef.current;
      if (hero) {
        const r = hero.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
        setScrollP(p);
      }
      const j = journeyRef.current;
      if (j) {
        const r = j.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
        setJourneyP(p);
      }
      // scroll-linked visual anchor (technique 12) moves through sections as page scrolls
      const anchor = scrollAnchorRef.current;
      if (anchor) {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        anchor.style.transform = `translate3d(${Math.sin(p * Math.PI * 2) * 40}px, ${p * 140}px, 0) rotate(${p * 180}deg) scale(${0.9 + Math.sin(p * Math.PI) * 0.25})`;
        anchor.style.opacity = String(0.55 + Math.sin(p * Math.PI) * 0.25);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  // Magnetic buttons (technique 9) - local reinforcement
  useEffect(() => {
    if (!fine || reduced) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const handlers = els.map((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.22}px, ${dy * 0.22}px)`;
      };
      const leave = () => { el.style.transform = ""; };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return { el, move, leave };
    });
    return () => handlers.forEach(({el, move, leave}) => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); el.style.transform = ""; });
  }, [fine, reduced]);

  // Tilt cards (technique 9)
  useEffect(() => {
    if (!fine || reduced) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const handlers = els.map((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateY(-2px)`;
      };
      const leave = () => { el.style.transform = ""; };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return { el, move, leave };
    });
    return () => handlers.forEach(({el, move, leave}) => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); el.style.transform = ""; });
  }, [fine, reduced]);

  // Cursor spotlight (technique 9)
  useEffect(() => {
    if (!fine || reduced) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-spotlight]"));
    const handlers = els.map((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
        el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
      };
      el.addEventListener("pointermove", move);
      return { el, move };
    });
    return () => handlers.forEach(({el, move}) => el.removeEventListener("pointermove", move));
  }, [fine, reduced]);

  // Drag-to-orbit wheel (technique 7) - per-frame updates, no React state per frame
  const orbitItems = [
    { id: "o1", poster: "/media/portfolio/posters/P01-poster.jpg", alt: "Proposal moment", categoryLabel: "Proposal", title: "A quiet yes" },
    { id: "o2", poster: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80", alt: "Wedding celebration", categoryLabel: "Wedding", title: "The aisle moment" },
    { id: "o3", poster: "/media/portfolio/posters/L07-poster.jpg", alt: "Corporate event", categoryLabel: "Corporate", title: "The room comes alive" },
    { id: "o4", poster: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80", alt: "Wedding couple", categoryLabel: "Wedding", title: "Held close" },
    { id: "o5", poster: "/media/portfolio/posters/P02-poster.jpg", alt: "Celebration detail", categoryLabel: "Celebration", title: "Details that linger" },
    { id: "o6", poster: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80", alt: "Event joy", categoryLabel: "Celebration", title: "Joy, unfiltered" },
  ];
  useEffect(() => {
    const container = orbitRef.current;
    if (!container) return;
    const cards = Array.from(container.querySelectorAll<HTMLElement>("[data-orbit-item]"));
    const total = cards.length;
    let last = performance.now();
    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!orbitPointer.current && !reduced) {
        orbitAngleRef.current += dt * 0.28; // slow auto-roll
      }
      const rect = container.getBoundingClientRect();
      const radius = Math.min(rect.width * 0.38, 320);
      const depth = 220;
      const a = orbitAngleRef.current;
      cards.forEach((card, i) => {
        const angle = a + (i / total) * Math.PI * 2;
        // sin/cos for x/y/z placement
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * depth;
        const y = Math.sin(angle * 0.7) * 18;
        const scale = 0.72 + ((z + depth) / (depth * 2)) * 0.38;
        const rotY = (angle * 180) / Math.PI;
        const opacity = 0.35 + ((z + depth) / (depth * 2)) * 0.65;
        const zIndex = Math.round(z + depth);
        // composed single matrix3d/transform per item
        card.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${z}px) rotateY(${rotY * 0.12}deg) scale(${scale})`;
        card.style.opacity = String(opacity);
        card.style.zIndex = String(zIndex);
        card.style.filter = z < -depth * 0.2 ? "blur(1px)" : "none";
      });
      orbitRaf.current = requestAnimationFrame(render);
    };
    orbitRaf.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(orbitRaf.current);
  }, [orbitItems.length, reduced]);

  const onOrbitPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    orbitPointer.current = { id: e.pointerId, x: e.clientX, startAngle: orbitAngleRef.current };
    setOrbitDragging(true);
  };
  const onOrbitPointerMove = (e: React.PointerEvent) => {
    if (!orbitPointer.current || orbitPointer.current.id !== e.pointerId) return;
    const dx = e.clientX - orbitPointer.current.x;
    // convert drag distance to radians
    const radians = (dx / 320) * Math.PI;
    orbitAngleRef.current = orbitPointer.current.startAngle + radians;
  };
  const onOrbitPointerUp = (e: React.PointerEvent) => {
    if (orbitPointer.current?.id === e.pointerId) { orbitPointer.current = null; setOrbitDragging(false); setOrbitAngle(orbitAngleRef.current); }
  };
  const rotateOrbit = (dir: number) => {
    orbitAngleRef.current += dir * (Math.PI / 3);
    setOrbitAngle(orbitAngleRef.current);
  };

  // Shuffle grid (technique 8)
  const shuffle = () => {
    setShuffleItems((prev) => {
      const arr = [...prev];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    });
    setShuffleAnnounce("Portfolio order shuffled.");
    window.setTimeout(() => setShuffleAnnounce(""), 1200);
  };

  const accordionItems = [
    { src: "/media/portfolio/posters/P03-poster.jpg", video: "/media/portfolio/previews/P03.mp4", label: "Proposal Details" },
    { src: "/media/portfolio/posters/L10-poster.jpg", video: "/media/portfolio/previews/L10.mp4", label: "Traditional wedding" },
    { src: "/media/portfolio/posters/L01-poster.jpg", video: "/media/portfolio/previews/L01.mp4", label: "Birthday celebration" },
    { src: "/media/portfolio/posters/L13-poster.jpg", video: "/media/portfolio/previews/L13.mp4", label: "Corporate gathering" },
  ];

  return (
    <div className="xp-page">
      {/* ===== 1. HERO / EXPLODED VIEW + TORUS (techniques 1,10,12) ===== */}
      <section className="xp-hero" ref={heroRef} id="xp-hero" aria-label="The Experience opening">
        <div className="xp-hero-canvas" aria-hidden="true">
          {webgl === false ? (
            <div className="xp-fallback-hero">
              <Image src="/media/portfolio/posters/L12-poster.jpg" alt="" fill priority sizes="100vw" style={{objectFit:"cover"}} />
            </div>
          ) : webgl === null ? (
            <div className="xp-fallback-hero" style={{background:"#1a1a1d"}} />
          ) : (
            <ExperienceScene progress={scrollP} reduced={reduced} />
          )}
        </div>
        <div className="xp-hero-scrim" />
        <div className="container xp-hero-content">
          <h1 className="display" style={{fontFamily:"var(--font-display), serif", fontWeight:500, maxWidth:"11ch"}}>
            Moments, held in dimension.
          </h1>
          <p className="lead">
            A closer look at how AMAGIFTY frames celebrations, the movement, the detail, the feeling that stays.
          </p>
          <div className="xp-hero-actions">
            <Link href="/book-event" className="btn btn-primary magnetic" data-magnetic>Book an Event</Link>
            <Link href="/portfolio" className="btn btn-secondary">Explore Our Work</Link>
          </div>
        </div>
        {/* technique 12: scroll-linked visual anchor */}
        <div className="xp-scroll-anchor" ref={scrollAnchorRef} aria-hidden="true">
          <span className="xp-anchor-ring" />
          <span className="xp-anchor-dot" />
        </div>
      </section>

      {/* ===== 2. MOMENTS IN FOCUS: accordion (2) + parallax speeds (5) + blur/focus (6) + IO reveal (3) ===== */}
      <section className="xp-section xp-moments" id="moments" aria-label="Moments in focus">
        <div className="container">
          <Reveal className="xp-section-head" rootMargin="-15% 0px -15% 0px">
            <p className="eyebrow">Moments in focus</p>
            <h2 className="h2" style={{fontFamily:"var(--font-display), serif", fontWeight:500}}>Every frame has a pulse.</h2>
            <p className="lead">Select a moment. Each one opens a different kind of celebration.</p>
          </Reveal>

          <div className="xp-accordion" role="region" aria-label="Event image accordion">
            {accordionItems.map((item, i) => {
              const active = i === activeAccordion;
              return (
                <button
                  key={item.label}
                  type="button"
                  className={`xp-accordion-item ${active ? "is-active" : ""}`}
                  onMouseEnter={() => setActiveAccordion(i)}
                  onFocus={() => setActiveAccordion(i)}
                  onClick={() => setActiveAccordion(i)}
                  aria-expanded={active}
                  aria-label={`Show ${item.label}`}
                >
                  <div className="xp-accordion-media">
                    <Image src={item.src} alt={item.label} fill sizes="(max-width: 800px) 100vw, 60vw" style={{objectFit:"cover"}} />
                    <video
                      className="xp-accordion-video"
                      src={item.video}
                      poster={item.src}
                      muted
                      loop
                      playsInline
                      autoPlay={!reduced && active}
                      preload="metadata"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="xp-accordion-overlay" />
                  <div className="xp-accordion-caption">
                    <span className="xp-accordion-label">{item.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* technique 5: independent image scroll speeds + technique 6: slow movement + blur */}
        <ParallaxStrip reduced={reduced} />
      </section>

      {/* ===== 3. AROUND THE CELEBRATION: drag-to-orbit wheel (7) ===== */}
      <section className="xp-section xp-orbit-section section-dark" id="orbit" aria-label="Around the celebration">
        <div className="container">
          <Reveal className="xp-section-head" rootMargin="-15% 0px -15% 0px">
            <p className="eyebrow">Around the celebration</p>
            <h2 className="h2" style={{fontFamily:"var(--font-display), serif", fontWeight:500}}>Turn the story.</h2>
            <p className="lead">A living circle of moments, always in motion. Reach in and turn it your way.</p>
          </Reveal>

          <div
            className={`xp-orbit ${orbitDragging ? "is-dragging" : ""}`}
            ref={orbitRef}
            onPointerDown={onOrbitPointerDown}
            onPointerMove={onOrbitPointerMove}
            onPointerUp={onOrbitPointerUp}
            onPointerCancel={onOrbitPointerUp}
            role="region"
            aria-label="Draggable featured work wheel"
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); rotateOrbit(-1); }
              if (e.key === "ArrowLeft") { e.preventDefault(); rotateOrbit(1); }
            }}
          >
            <div className="xp-orbit-stage">
              {orbitItems.map((item) => (
                <article className="xp-orbit-card" key={item.id} data-orbit-item>
                  <div className="xp-orbit-card-media">
                    <Image src={item.poster || "/media/portfolio/posters/P03-poster.jpg"} alt={item.alt} fill sizes="280px" style={{objectFit:"cover"}} />
                  </div>
                  <div className="xp-orbit-card-body">
                    <p className="xp-orbit-card-cat">{item.categoryLabel}</p>
                    <h3 className="xp-orbit-card-title">{item.title}</h3>
                  </div>
                </article>
              ))}
            </div>
            <div className="xp-orbit-center" aria-hidden="true">
              <span className="xp-orbit-center-ring" />
              <span className="xp-orbit-center-label">AMAGIFTY</span>
            </div>
          </div>

        </div>
      </section>

      {/* ===== 4. A CONNECTED STORY: CatmullRomCurve3 path + scroll-linked (11,12,3) ===== */}
      <section className="xp-section xp-journey" id="journey" ref={journeyRef} aria-label="A connected story">
        <div className="xp-journey-sticky">
          <div className="xp-journey-canvas" aria-hidden="true">
            {webgl ? <JourneyScene progress={journeyP} reduced={reduced} /> : (
              <div className="xp-journey-fallback"><div className="xp-journey-fallback-line" style={{["--p" as string]: journeyP} as React.CSSProperties} /></div>
            )}
          </div>
          <div className="container xp-journey-overlay">
            <div className="xp-journey-copy">
              <Reveal rootMargin="-45% 0px -45% 0px" threshold={0} className="xp-journey-step">
                <p className="eyebrow">A connected story</p>
                <h2 className="h2" style={{fontFamily:"var(--font-display), serif", fontWeight:500}}>One thread, many moments.</h2>
                <p className="lead">From preparation to the final dance, the day moves as one story.</p>
              </Reveal>
              <Reveal rootMargin="-45% 0px -45% 0px" threshold={0} className="xp-journey-step">
                <p className="xp-step-num">01</p>
                <h3 className="h3">The gathering</h3>
                <p className="muted">The room fills. Details settle into place. Anticipation becomes atmosphere.</p>
              </Reveal>
              <Reveal rootMargin="-45% 0px -45% 0px" threshold={0} className="xp-journey-step">
                <p className="xp-step-num">02</p>
                <h3 className="h3">The celebration</h3>
                <p className="muted">Movement, colour, sound. The moments you planned and the ones you didn't.</p>
              </Reveal>
              <Reveal rootMargin="-45% 0px -45% 0px" threshold={0} className="xp-journey-step">
                <p className="xp-step-num">03</p>
                <h3 className="h3">The keepsake</h3>
                <p className="muted">What remains after the music fades: images and films you return to.</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 5. SHUFFLE GRID (8) + reveals/spotlight/tilt (9) ===== */}
      <section className="xp-section xp-grid-section section-soft" id="collection" aria-label="Explore the collection">
        <div className="container">
          <div className="section-head-row">
            <Reveal className="section-head" style={{marginBottom:0}} rootMargin="-15% 0px -15% 0px">
              <p className="eyebrow">Explore the collection</p>
              <h2 className="h2" style={{fontFamily:"var(--font-display), serif", fontWeight:500}}>A different order, a different mood.</h2>
              <p className="lead">Shuffle the work. Every arrangement reveals new connections.</p>
            </Reveal>
            <button type="button" className="btn btn-secondary magnetic" data-magnetic onClick={shuffle} aria-label="Shuffle portfolio order">
              Shuffle the work
            </button>
          </div>
          <p className="sr-only" aria-live="polite">{shuffleAnnounce}</p>

          <div className="xp-shuffle-grid">
            {shuffleItems.map((item) => (
              <Reveal key={item.id} as="article" className="xp-grid-card tilt-card spotlight-card" rootMargin="-10% 0px -10% 0px" data-tilt data-spotlight>
                <Link href={`/portfolio/${item.slug}`} className="xp-grid-card-media" aria-label={item.title}>
                  <Image src={item.poster || "/media/portfolio/posters/P03-poster.jpg"} alt={item.alt} fill sizes="(max-width:700px) 100vw, 33vw" style={{objectFit:"cover"}} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. MELTING TRANSITION demo CTA (4) + magnetic + sticky nav already (9) ===== */}
      <section className="xp-section xp-transition-cta section-ink" id="next-story" aria-label="Move to the next story">
        <div className="container xp-transition-inner">
          <Reveal rootMargin="-15% 0px -15% 0px">
            <p className="eyebrow">Move to the next story</p>
            <h2 className="h2" style={{fontFamily:"var(--font-display), serif", fontWeight:500, maxWidth:"14ch"}}>
              See how it comes together.
            </h2>
            <p className="lead" style={{marginTop:"1rem"}}>
              Step into the portfolio or explore a service. The route transition carries you there.
            </p>
            <div style={{display:"flex", gap:"1rem", flexWrap:"wrap", marginTop:"2rem"}}>
              <Link href="/portfolio" className="btn btn-primary magnetic" data-magnetic>Open the Portfolio</Link>
              <Link href="/event-coverage" className="btn btn-secondary magnetic" data-magnetic>Event Coverage</Link>
            </div>
          </Reveal>
          <Reveal className="xp-transition-visual" rootMargin="-10% 0px -10% 0px">
            <StorySlides />
          </Reveal>
        </div>
      </section>

      {/* ===== 7. MAKE IT HAPPEN (9: magnetic CTAs, smooth back-to-top via global) ===== */}
      <section className="xp-section xp-final-cta" id="make-it-happen" aria-label="Make it happen">
        <div className="container xp-final-inner">
          <Reveal rootMargin="-10% 0px -10% 0px">
            <p className="eyebrow">Make it happen</p>
            <h2 className="display" style={{fontFamily:"var(--font-display), serif", fontWeight:500, maxWidth:"10ch", fontSize:"clamp(2.4rem,6vw,4.6rem)"}}>
              Your moment is next.
            </h2>
            <p className="lead" style={{marginTop:"1.25rem"}}>Tell us about the day you are planning. We'll bring the care, the craft, and the calm.</p>
            <div style={{display:"flex", gap:"1rem", flexWrap:"wrap", marginTop:"2rem"}}>
              <Link href="/book-event" className="btn btn-primary magnetic" data-magnetic>Book an Event</Link>
              <Link href="/request-social-media-quote" className="btn btn-secondary magnetic" data-magnetic>Request a Quote</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

/* Slide transition (Move to the next story) */
function StorySlides() {
  const slides = [
    "/media/portfolio/posters/P01-poster.jpg",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    "/media/portfolio/posters/L07-poster.jpg",
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80",
  ];
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 2600);
    return () => window.clearInterval(id);
  }, [slides.length]);
  return (
    <div className="xp-story-slides" aria-hidden="true">
      {slides.map((src, i) => (
        <div key={src} className={`xp-story-slide ${i === index ? "is-active" : ""}`}>
          <Image src={src} alt="" fill sizes="(max-width: 900px) 100vw, 40vw" style={{ objectFit: "cover" }} />
        </div>
      ))}
    </div>
  );
}

/* Parallax strip (technique 5 + 6) */
function ParallaxStrip({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-speed]"));
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress 0..1 as strip passes through viewport
      const p = (vh - r.top) / (vh + r.height);
      layers.forEach((layer) => {
        const speed = parseFloat(layer.dataset.speed || "0");
        const y = (p - 0.5) * speed * 180;
        const blurMax = parseFloat(layer.dataset.blurmax || "0");
        // blur-to-focus: blur reduces near center (p~0.5)
        const dist = Math.abs(p - 0.5);
        const blur = blurMax * dist * 2;
        layer.style.transform = `translate3d(0, ${y}px, 0)`;
        layer.style.filter = blurMax > 0 ? `blur(${Math.min(blur, blurMax)}px)` : "";
      });
      raf = 0;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [reduced]);

  return (
    <div className="xp-parallax" ref={ref} aria-label="Layered event moments">
      <div className="xp-parallax-inner">
        <div className="xp-parallax-layer xp-parallax-a" data-speed="0.25" data-blurmax="0">
          <Image src="/media/portfolio/posters/P01-poster.jpg" alt="Event moment" fill sizes="40vw" style={{objectFit:"cover"}} />
        </div>
        <div className="xp-parallax-layer xp-parallax-b" data-speed="-0.45" data-blurmax="6">
          <Image src="/media/portfolio/posters/P02-poster.jpg" alt="Celebration detail" fill sizes="30vw" style={{objectFit:"cover"}} />
        </div>
        <div className="xp-parallax-layer xp-parallax-c" data-speed="0.7" data-blurmax="0">
          <Image src="/media/portfolio/posters/L10-poster.jpg" alt="Event atmosphere" fill sizes="28vw" style={{objectFit:"cover"}} />
        </div>
        <div className="xp-parallax-copy">
          <p className="xp-parallax-kicker">Depth in every detail</p>
          <p className="xp-parallax-text">Layers move at their own pace , like memories do.</p>
        </div>
      </div>
    </div>
  );
}


