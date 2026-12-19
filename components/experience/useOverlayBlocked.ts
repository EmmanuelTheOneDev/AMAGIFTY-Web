"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * True while any matching element (footer, form review area) is on screen, so
 * floating controls can step aside instead of covering content.
 */
export function useOverlayBlocked(selector: string) {
  const pathname = usePathname();
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll(selector));
    if (!targets.length || typeof IntersectionObserver === "undefined") return;

    const visible = new Set<Element>();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        setBlocked(visible.size > 0);
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0 }
    );
    targets.forEach((target) => obs.observe(target));
    return () => obs.disconnect();
  }, [pathname, selector]);

  return blocked;
}
