"use client";

import { useEffect } from "react";
import type { Tone } from "@/content";
import { type Palette, tones } from "@/lib/tones";

const hexToRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

const rgb = Object.fromEntries(
  Object.entries(tones).map(([name, palette]) => [
    name,
    Object.fromEntries(Object.entries(palette).map(([k, v]) => [k, hexToRgb(v)])),
  ]),
) as Record<Tone, Record<keyof Palette, number[]>>;

const keys = Object.keys(tones.paper) as (keyof Palette)[];

// Smoothstep easing so blends start and finish softly.
const ease = (t: number) => t * t * (3 - 2 * t);
const clamp = (t: number) => Math.min(1, Math.max(0, t));

/**
 * Scroll-linked colour blending. Every element with [data-tone] marks where a
 * tone begins. As that point approaches the middle of the screen, the page
 * colours mix from the previous tone to the next one, frame by frame with the
 * scroll, so changes are gradual rather than a switch. The dark tone gets a
 * longer blend so the move to black is slow.
 */
export function ScrollTone() {
  useEffect(() => {
    const root = document.documentElement;
    const marks = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]:not(html)"));
    let frame = 0;

    const paint = () => {
      frame = 0;
      const vh = window.innerHeight;
      const centre = vh / 2;

      let from = (marks[0]?.dataset.tone ?? "paper") as Tone;
      let to = from;
      let t = 0;

      for (let i = 1; i < marks.length; i++) {
        const next = marks[i].dataset.tone as Tone;
        if (next === from) continue;
        const top = marks[i].getBoundingClientRect().top;
        const span = next === "ink" || from === "ink" ? vh * 0.9 : vh * 0.5;
        // 0 when the boundary is `span` below the centre, 1 when it reaches the centre.
        const progress = clamp((centre + span - top) / span);
        if (progress >= 1) {
          from = next;
          continue;
        }
        if (progress > 0) {
          to = next;
          t = ease(progress);
        }
        break;
      }

      for (const k of keys) {
        const a = rgb[from][k];
        const b = rgb[to][k];
        const mixed = a.map((v, j) => Math.round(v + (b[j] - v) * t));
        root.style.setProperty(`--color-${k}`, `rgb(${mixed.join(" ")})`);
      }
      root.dataset.tone = t > 0.5 ? to : from;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
