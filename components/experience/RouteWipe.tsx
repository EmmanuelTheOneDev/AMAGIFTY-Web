"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { usePrefersReducedMotion } from "./useMediaPrefs";

export function RouteWipe() {
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    // Trigger a side-to-side wipe on route changes (including back/forward).
    if (reduced) return;
    setKey((k) => k + 1);
    setActive(true);
    const t = window.setTimeout(() => setActive(false), 900);
    return () => window.clearTimeout(t);
  }, [pathname, reduced]);

  if (reduced) return null;

  return (
    <div
      key={key}
      className={`route-wipe ${active ? "route-wipe-active" : ""}`}
      aria-hidden="true"
    >
      <div className="route-wipe-panel" />
    </div>
  );
}
