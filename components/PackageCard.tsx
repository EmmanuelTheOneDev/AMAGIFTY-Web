"use client";

import Link from "next/link";
import { useRef } from "react";

type Pkg = {
  name: string;
  priceLabel: string;
  includes: readonly string[];
  note: string;
  featured?: boolean;
};

export function PackageCard({ pkg }: { pkg: Pkg }) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateY(-4px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };

  return (
    <article
      ref={ref}
      className={`package-card tilt-card ${pkg.featured ? "featured" : ""}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {pkg.featured && <span className="package-featured-label">Most requested</span>}
      <h3 className="package-name">{pkg.name}</h3>
      <p className="package-price">{pkg.priceLabel}</p>
      <p className="package-price-note">{pkg.note}</p>
      <ul className="package-list">
        {pkg.includes.map((inc) => <li key={inc}>{inc}</li>)}
      </ul>
      <Link href="/book-event" className={`btn ${pkg.featured ? "btn-primary" : "btn-secondary"}`}>
        Book an Event
      </Link>
    </article>
  );
}