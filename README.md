This is the [Next.js](https://nextjs.org) website for **Vibrancy Digital**, built with the App Router, TypeScript, Tailwind CSS, and [Framer Motion](https://www.framer.com/motion/).

## Getting Started

Create a local env file from the example, then start the dev server:

```bash
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Dashboard

The dashboard at `/admin` is [Payload](https://payloadcms.com) running inside this project, with MongoDB as its database.

1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas), add a database user, and allow access from your host under **Network Access**.
2. Put the connection string in `MONGODB_URI` and a random text in `PAYLOAD_SECRET` (see `.env.example`), then restart the server.
3. Open `/admin` and create the first account right away: the first visitor becomes the administrator.
4. Press **Load content** once. It copies the site's built-in text, prices and images into the database; from then on the site shows what the dashboard says.

- Set the same variables in production. While they are missing, the site shows its built-in content.
- Uploaded images live in the `mediaFiles` collection in MongoDB (4 MB each at most).
- Collections and fields are in `src/cms`. Run `npm run generate` after changing them.
- The wording of every page starts out in `src/lib/copy`. The dashboard builds its forms under **Pages** from those files, so a text added there can be edited right away. Drawings, colours and layout stay in the code.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint
- `npm run generate` — rebuild the dashboard's types and import map

## SEO setup

- Site metadata lives in `src/app/(site)/layout.tsx` and is driven by `src/lib/site.ts`
- Home page canonical and Open Graph metadata live in `src/app/(site)/page.tsx`
- `src/app/sitemap.ts`, `src/app/robots.ts`, and `src/app/manifest.ts` generate `/sitemap.xml`, `/robots.txt`, and `/manifest.webmanifest`
- `src/app/opengraph-image.tsx` generates the 1200×630 Open Graph / Twitter card image
- Organization + WebSite JSON-LD is rendered from `src/components/json-ld.tsx`
- Set `NEXT_PUBLIC_SITE_URL` in production so canonical URLs resolve to the live domain

## Animation

Framer Motion is installed as `framer-motion`. Add `"use client"` to any component that uses hooks or motion components, then import from `framer-motion` (see `src/components/hero.tsx` for an example).
