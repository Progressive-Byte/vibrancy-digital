This is the [Next.js](https://nextjs.org) website for **Vibrancy Digital**, built with the App Router, TypeScript, Tailwind CSS, and [Framer Motion](https://www.framer.com/motion/).

## Getting Started

Create a local env file from the example, then start the dev server:

```bash
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

## SEO setup

- Site metadata lives in `src/app/layout.tsx` and is driven by `src/lib/site.ts`
- Home page canonical and Open Graph metadata live in `src/app/page.tsx`
- `src/app/sitemap.ts`, `src/app/robots.ts`, and `src/app/manifest.ts` generate `/sitemap.xml`, `/robots.txt`, and `/manifest.webmanifest`
- `src/app/opengraph-image.tsx` generates the 1200×630 Open Graph / Twitter card image
- Organization + WebSite JSON-LD is rendered from `src/components/json-ld.tsx`
- Set `NEXT_PUBLIC_SITE_URL` in production so canonical URLs resolve to the live domain

## Animation

Framer Motion is installed as `framer-motion`. Add `"use client"` to any component that uses hooks or motion components, then import from `framer-motion` (see `src/components/hero.tsx` for an example).
