import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

/* Shared media-query store so hooks below never call setState inside effects. */
const listeners = new Set<() => void>();

function subscribeMedia(callback: () => void) {
  listeners.add(callback);
  if (listeners.size === 1) {
    window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", notify);
    window.matchMedia("(hover: hover) and (pointer: fine)").addEventListener("change", notify);
    window.matchMedia("(max-width: 768px)").addEventListener("change", notify);
  }
  return () => {
    listeners.delete(callback);
    if (listeners.size === 0) {
      window.matchMedia("(prefers-reduced-motion: reduce)").removeEventListener("change", notify);
      window.matchMedia("(hover: hover) and (pointer: fine)").removeEventListener("change", notify);
      window.matchMedia("(max-width: 768px)").removeEventListener("change", notify);
    }
  };
}

function notify() {
  listeners.forEach((fn) => fn());
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeMedia,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function useFinePointer(): boolean {
  return useSyncExternalStore(
    subscribeMedia,
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    () => false,
  );
}

/** Small screens / coarse devices get lighter 3D settings. */
export function useIsMobile(): boolean {
  return useSyncExternalStore(
    subscribeMedia,
    () => window.matchMedia("(max-width: 768px)").matches || window.matchMedia("(pointer: coarse)").matches,
    () => false,
  );
}

let webglSupported: boolean | null = null;
function getWebglSupported(): boolean {
  if (webglSupported !== null) return webglSupported;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    webglSupported = !!gl;
  } catch {
    webglSupported = false;
  }
  return webglSupported;
}

function subscribeNever() {
  return () => {};
}

/** null = not yet checked (SSR/first client render), true/false = support. */
export function useWebGLSupport(): boolean | null {
  return useSyncExternalStore(
    subscribeNever,
    getWebglSupported,
    () => null,
  );
}

/**
 * Tracks whether an element is in the viewport. Used to pause 3D canvases
 * (frameloop "never") while their section is off screen — big battery/CPU win
 * on mobile without removing any 3D.
 */
export function useInView<T extends HTMLElement>(ref: React.RefObject<T | null>, rootMargin = "100px"): boolean {
  const [inView, setInView] = useState(false);
  const stableCallback = useCallback((entry: IntersectionObserverEntry) => {
    setInView(entry.isIntersecting);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(raf);
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(stableCallback),
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, stableCallback]);

  return inView;
}