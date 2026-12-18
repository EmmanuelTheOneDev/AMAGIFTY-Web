"use client";

import Link from "next/link";

type Pkg = {
  name: string;
  priceLabel: string;
  includes: readonly string[];
  note: string;
  featured?: boolean;
};

export function PackageCard({ pkg }: { pkg: Pkg }) {
  return (
    <article
      className={`package-card tilt-card ${pkg.featured ? "featured" : ""}`}
      data-tilt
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