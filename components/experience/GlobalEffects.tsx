"use client";

import { useEffect } from "react";
import { useFinePointer, usePrefersReducedMotion } from "./useMediaPrefs";

export function GlobalEffects() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!fine || reduced) return;

    let activeMagnetic: HTMLElement | null = null;
    let activeTilt: HTMLElement | null = null;

    const onPointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;

      const mag = target?.closest?.<HTMLElement>("[data-magnetic]") ?? null;
      if (activeMagnetic && activeMagnetic !== mag) {
        activeMagnetic.style.transform = "";
      }
      activeMagnetic = mag;
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        mag.style.transform = `translate(${dx * 0.2}px, ${dy * 0.2}px)`;
      }

      const tilt = target?.closest?.<HTMLElement>("[data-tilt]") ?? null;
      if (activeTilt && activeTilt !== tilt) {
        activeTilt.style.transform = "";
      }
      activeTilt = tilt;
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg) translateY(-2px)`;
      }

      const spot = target?.closest?.<HTMLElement>("[data-spotlight]") ?? null;
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
        spot.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
      }
    };

    const resetTransforms = () => {
      if (activeMagnetic) {
        activeMagnetic.style.transform = "";
        activeMagnetic = null;
      }
      if (activeTilt) {
        activeTilt.style.transform = "";
        activeTilt = null;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", resetTransforms);
    window.addEventListener("scroll", resetTransforms, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", resetTransforms);
      window.removeEventListener("scroll", resetTransforms);
      resetTransforms();
    };
  }, [fine, reduced]);

  return null;
}
