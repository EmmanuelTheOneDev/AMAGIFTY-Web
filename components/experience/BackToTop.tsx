"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "./useMediaPrefs";
import { useOverlayBlocked } from "./useOverlayBlocked";

export function BackToTop() {
  const [show, setShow] = useState(false);
  const reduced = usePrefersReducedMotion();
  const blocked = useOverlayBlocked(".site-footer, .form-shell");

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className={`back-to-top ${show && !blocked ? "back-to-top-visible" : ""}`}
      onClick={scrollTop}
      aria-label="Back to top"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
