"use client";

import { useState } from "react";
import { PortfolioCard } from "@/components/PortfolioCard";
import type { PortfolioItem, PortfolioCategory } from "@/lib/content";

const filters: { label: string; value: PortfolioCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Weddings", value: "wedding" },
  { label: "Birthdays", value: "birthday" },
  { label: "Celebrations", value: "celebration" },
  { label: "Corporate", value: "corporate" },
  { label: "Details", value: "detail" },
];

export function PortfolioBrowser({ items }: { items: PortfolioItem[] }) {
  const [active, setActive] = useState<PortfolioCategory | "all">("all");
  const shown = active === "all" ? items : items.filter((i) => i.category === active);

  return (
    <>
      <div
        className="filter-bar"
        role="group"
        aria-label="Filter portfolio by category"
        style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginBottom: "2rem" }}
      >
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            className={`chip ${active === f.value ? "active" : ""}`}
            aria-pressed={active === f.value}
            onClick={() => setActive(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="portfolio-grid" aria-live="polite">
        {shown.map((item) => <PortfolioCard key={item.id} item={item} />)}
      </div>
      {shown.length === 0 && <p className="muted">No work in this category yet.</p>}
    </>
  );
}
