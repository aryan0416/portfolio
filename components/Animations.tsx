"use client";

import { useEffect } from "react";

/**
 * Starts the page's scroll animations (lib/animations.ts) once the browser is
 * idle after first paint, so GSAP, ScrollTrigger and Lenis never hold up loading.
 */
export function Animations() {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    const start = () =>
      import("@/lib/animations").then(({ initAnimations }) => {
        if (!cancelled) cleanup = initAnimations();
      });

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 1200 })
      : window.setTimeout(start, 300);

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cleanup?.();
    };
  }, []);

  return null;
}
