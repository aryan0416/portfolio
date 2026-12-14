# Aryan Dahiya — Portfolio

Personal portfolio of Aryan Dahiya, a CS (AI/ML) undergraduate at Chandigarh University who builds ML systems and ships products. Minimal, editorial layout: selected projects as short case studies with diagrams, research, competitive programming, leadership and a timeline.

**Live:** https://aryan-dahiya.netlify.app

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + TypeScript
- Tailwind CSS v4, with design tokens in `app/globals.css`
- Framer Motion for small scroll reveals, plus scroll-driven section colours and a CSS scroll-progress bar (all reduced for reduced-motion users)
- Fonts via `next/font`: Instrument Serif, Inter, IBM Plex Mono
- Static export (`out/`), deployed on Netlify (`netlify.toml`)

Lighthouse (local production build): Performance 98, Accessibility 100, Best Practices 100, SEO 100.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev       # http://localhost:3000
```

```bash
npm run lint      # ESLint
npm run build     # production build
npm start         # serve the production build
```

## Editing content

Everything on the page comes from `content.ts`: profile, projects, publications, timeline and links. Each section has a colour `tone`; the tones themselves are defined in `app/globals.css`. Values that start with `TODO:` are placeholders; they show as dashed text on the page (and placeholder links are hidden) until filled in.

## Structure

```
app/
  globals.css      design tokens + base styles
  layout.tsx       fonts, metadata, header, footer, skip link
  page.tsx         section order
  icon.svg         favicon
components/        Hero, Projects, FlowDiagram, Research, Timeline, ...
content.ts         all site content
```

## License

© 2026 Aryan Dahiya. All rights reserved.
