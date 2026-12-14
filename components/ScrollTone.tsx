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

// WCAG relative luminance and contrast ratio.
const luminance = (c: number[]) => {
  const [r, g, b] = c.map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: number[], b: number[]) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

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

      // Surfaces (background, rules, accent) blend smoothly with the scroll.
      const mix = (k: keyof Palette) =>
        rgb[from][k].map((v, j) => Math.round(v + (rgb[to][k][j] - v) * t));
      const paper = mix("paper");
      for (const k of ["paper", "rule", "accent"] as const) {
        root.style.setProperty(
          `--color-${k}`,
          `rgb(${(k === "paper" ? paper : mix(k)).join(" ")})`,
        );
      }

      // Text never fades through the background colour: it uses whichever tone's
      // text colours read better on the current background, and secondary text
      // falls back to the main text colour while the background is mid-grey.
      const text = contrast(rgb[from].ink, paper) >= contrast(rgb[to].ink, paper) ? from : to;
      const muted = contrast(rgb[text].muted, paper) >= 4.5 ? rgb[text].muted : rgb[text].ink;
      root.style.setProperty("--color-ink", `rgb(${rgb[text].ink.join(" ")})`);
      root.style.setProperty("--color-muted", `rgb(${muted.join(" ")})`);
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
