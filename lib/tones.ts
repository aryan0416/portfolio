import type { Tone } from "@/content";

/** Colour set for each section tone. Every text/background pair meets WCAG AA. */
export type Palette = {
  paper: string;
  ink: string;
  muted: string;
  rule: string;
  accent: string;
};

const light = { ink: "#1a1a1a", muted: "#5c5852" };

export const tones: Record<Tone, Palette> = {
  paper: { ...light, paper: "#f1efeb", rule: "#d6d2ca", accent: "#1f3a5f" }, // ink-blue
  clay: { ...light, paper: "#efe7de", rule: "#d9cbbd", accent: "#9a3b1f" }, // rust
  sage: { ...light, paper: "#e6ebe2", rule: "#c9d1c3", accent: "#35552f" }, // moss
  plum: { ...light, paper: "#ece6ea", rule: "#d4c9d0", accent: "#5b3a5e" }, // plum
  mist: { ...light, paper: "#e4e9ee", rule: "#c8d0d8", accent: "#1f3a5f" }, // ink-blue
  ink: { paper: "#161616", ink: "#f1efeb", muted: "#a9a49c", rule: "#3a3834", accent: "#e8a66e" }, // amber on dark
};
