# Aryan Dahiya — Portfolio

Personal portfolio of Aryan Dahiya, a CS (AI/ML) undergraduate at Chandigarh University who builds ML systems and ships products.

**Live:** TODO: add live URL after deploy

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4 (design tokens in `app/globals.css`)
- Fonts via `next/font`: Instrument Serif, Inter, IBM Plex Mono

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run lint    # lint
npm run build   # production build
npm start       # serve the production build
```

## Editing content

All text, links and data live in `content.ts`. Values starting with `TODO:` are placeholders.

## Structure

```
app/
  globals.css   design tokens + base styles
  layout.tsx    fonts, metadata, header, footer, skip link
  page.tsx      page sections
  icon.svg      favicon
components/     SiteHeader, SkipLink, Section, SiteFooter
content.ts      all site content
```
