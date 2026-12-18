"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { usePrefersReducedMotion } from "./useMediaPrefs";

export function RouteWipe() {
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(false);

  useEffect(() => {
    // Trigger a side-to-side wipe on route changes (including back/forward).
    if (reduced) return;
    const start = window.setTimeout(() => setActive(true), 0);
    const stop = window.setTimeout(() => setActive(false), 900);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(stop);
    };
  }, [pathname, reduced]);

  if (reduced) return null;

  return (
    <div
      key={pathname}
      className={`route-wipe ${active ? "route-wipe-active" : ""}`}
      aria-hidden="true"
    >
      <div className="route-wipe-panel" />
    </div>
  );
}