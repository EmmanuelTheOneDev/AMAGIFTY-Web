"use client";

import { useEffect } from "react";
import { useFinePointer, usePrefersReducedMotion } from "./useMediaPrefs";

export function GlobalEffects() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!fine || reduced) return;
    const cleanups: Array<() => void> = [];

    const bindMagnetic = () => {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        if ((el as HTMLElement & { __mag?: boolean }).__mag) return;
        (el as HTMLElement & { __mag?: boolean }).__mag = true;
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          el.style.transform = `translate(${dx * 0.2}px, ${dy * 0.2}px)`;
        };
        const leave = () => { el.style.transform = ""; };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); delete (el as HTMLElement & { __mag?: boolean }).__mag; });
      });
    };

    const bindTilt = () => {
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        if ((el as HTMLElement & { __tilt?: boolean }).__tilt) return;
        (el as HTMLElement & { __tilt?: boolean }).__tilt = true;
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg) translateY(-2px)`;
        };
        const leave = () => { el.style.transform = ""; };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); delete (el as HTMLElement & { __tilt?: boolean }).__tilt; });
      });
    };

    const bindSpotlight = () => {
      document.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((el) => {
        if ((el as HTMLElement & { __spot?: boolean }).__spot) return;
        (el as HTMLElement & { __spot?: boolean }).__spot = true;
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
          el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
        };
        el.addEventListener("pointermove", move);
        cleanups.push(() => { el.removeEventListener("pointermove", move); delete (el as HTMLElement & { __spot?: boolean }).__spot; });
      });
    };

    const run = () => { bindMagnetic(); bindTilt(); bindSpotlight(); };
    run();
    const obs = new MutationObserver(() => run());
    obs.observe(document.body, { childList: true, subtree: true });
    return () => { obs.disconnect(); cleanups.forEach((fn) => fn()); };
  }, [fine, reduced]);

  return null;
}
