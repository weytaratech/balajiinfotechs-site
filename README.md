# Balaji Infotech – All IT Solutions

Next.js + React + TypeScript + Tailwind CSS website for Balaji Infotech, Pune:
IT, security and communication solutions for offices, industries, schools,
hospitals, commercial buildings and residential projects.

Live domain: https://balajiinfotechs.com

## Tech stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS 3
- Next/Image for optimized images

## Project structure

```text
app/
  layout.tsx                Root layout, metadata, JSON-LD, header/footer
  page.tsx                  Homepage composition
  globals.css               Tailwind + base styles
  robots.ts                 robots.txt generation
  sitemap.ts                sitemap.xml generation
  credits/page.tsx          Image credits page

components/
  Header.tsx                Top bar + sticky nav + mobile menu
  Hero.tsx                  Hero with WhatsApp/call CTAs
  TrustStrip.tsx            Scrolling service trust strip
  Products.tsx              Exact-order products grid + secondary services
  Brands.tsx                Brands We Partner With
  Industries.tsx            Industries served
  About.tsx                 About + company details
  WhyUs.tsx                 Why choose us / AMC
  Contact.tsx               WhatsApp enquiry form + contact card
  Footer.tsx                Footer with product links, GST/PAN, contact
  FloatingActions.tsx       Floating WhatsApp + back-to-top

lib/data.ts                 Business data, products, brands, services

public/assets/
  images/<category>/        Product reference images
  images/brands/            Brand logo placeholders
  logo.png / logo.webp      Site logo

docs/
  PROJECT_BRIEF_FOR_DEVELOPER.md  Original handover brief (static-site era)
  businessinfo.txt          Source business details
  links.txt                 Source contact/social links
  source-assets/            Original logo source files (git-ignored)

legacy-static/              Previous static HTML/CSS/JS version (archive)
```

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build

```bash
npm run build
npm run start
npm run typecheck
```

## Deploy

Deploy as a standard Next.js app (Vercel or any Node hosting).
`robots.txt` and `sitemap.xml` are generated from `app/robots.ts` and `app/sitemap.ts`.

## Notes

- Enquiries open WhatsApp with a pre-filled message; there is no backend.
- Brand logos in `public/assets/images/brands/` are original assets sourced from official brand websites (Panasonic via Wikimedia Commons).
- Product reference images can be replaced with Balaji Infotech photography; update `/credits`.
- The exact product order is defined in `lib/data.ts` (`PRODUCTS`) and reused by the grid, footer links and form select.
