"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Use centered band rootMargin like -45% 0px -45% 0px for "crossing middle" triggers */
  rootMargin?: string;
  threshold?: number | number[];
  once?: boolean;
  as?: "div" | "section" | "article" | "figure" | "li";
  id?: string;
  style?: React.CSSProperties;
};

export function Reveal({
  children,
  className = "",
  rootMargin = "0px 0px -10% 0px",
  threshold = 0.15,
  once = true,
  as: Tag = "div",
  id,
  style,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // rAF keeps these setState calls out of the synchronous effect body.
    if (reduced || typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }
    const armRaf = requestAnimationFrame(() => setArmed(true));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) obs.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { root: null, rootMargin, threshold }
    );
    obs.observe(el);
    return () => {
      cancelAnimationFrame(armRaf);
      obs.disconnect();
    };
  }, [rootMargin, threshold, once]);

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`reveal ${armed ? "will-reveal" : ""} ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={style}
    >
      {children}
    </Tag>
  );
}