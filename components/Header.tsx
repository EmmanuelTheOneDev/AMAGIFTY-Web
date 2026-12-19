"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "header-scrolled" : ""}`}>
      <div className="container header-inner">
        <Link href="/" className="brand" onClick={() => setOpenPath(null)}>
          <span className="brand-mark">AMAGIFTY</span>
          <span className="brand-sub">Visuals &amp; Events</span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-cta">
          <Link href="/book-event" className="btn btn-primary magnetic" data-magnetic>Book an Event</Link>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <div id="mobile-nav" className={`mobile-nav ${open ? "open" : ""}`}>
        <nav className="container mobile-nav-inner" aria-label="Mobile">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setOpenPath(null)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/request-social-media-quote" className="nav-link" onClick={() => setOpenPath(null)}>
            Request a Social Media Quote
          </Link>
          <Link href="/book-event" className="btn btn-primary" onClick={() => setOpenPath(null)}>
            Book an Event
          </Link>
        </nav>
      </div>
    </header>
  );
}
