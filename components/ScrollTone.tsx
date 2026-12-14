"use client";

import { useEffect } from "react";

/**
 * Watches every element with [data-tone] and, when one crosses the middle of
 * the viewport, sets <html data-tone="..."> so the page colours ease to it.
 */
export function ScrollTone() {
  useEffect(() => {
    const root = document.documentElement;
    const targets = document.querySelectorAll<HTMLElement>("[data-tone]:not(html)");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            root.dataset.tone = entry.target.getAttribute("data-tone") ?? "paper";
          }
        }
      },
      // A thin band across the middle of the screen decides the active section.
      { rootMargin: "-50% 0px -50% 0px" },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
