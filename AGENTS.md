# Balaji Infotech – Website (AGENTS.md)

Next.js B2B IT/security site for a Pune installer. Goal: look like hikvision.com / cpplusworld.com. Mobile-first, fast, no backend.

## Working rules (token discipline – follow strictly)
1. Do NOT open images, `.cdr`, `.pdf`, `package-lock.json`, or `node_modules`. List folders with `ls`, never read binaries.
2. Read a file once. Edit with targeted patches, never rewrite a whole file unless creating it.
3. Work in the phases below. Finish a phase, run its check, then stop and report in 3 lines max. Wait for "next".
4. No explanations, no summaries of code, no new dependencies beyond `package.json`. Use Next.js + TypeScript + Tailwind patterns already in the repo.
5. Don't re-fetch inspiration sites. Design tokens below are final.
6. Ask nothing unless blocked. Make a sensible choice and note it in one line.

## Stack
Next.js 15 App Router + React 19 + TypeScript + Tailwind CSS 3. Entry: `app/layout.tsx`, `app/page.tsx`; components in `components/`; data in `lib/data.ts`. Google Fonts via `next/font`: Inter (body), Poppins (headings). Inline SVG icons in `components/icons.tsx`. Images in `public/assets/images/<category>/` served with `next/image` (`fill` or `width`/`height`), descriptive `alt`. Hosting: standard Next.js deployment (Vercel or Node host).

## Design tokens
- Colors: navy `#0a1f3a` (header/footer/hero), blue `#0071c5` (primary/CTA), red `#c8102e` (accent only), white/`#f4f7fb` sections, text `#1b2733`.
- Type: Poppins 600/700 headings, Inter 400/500 body. Fluid sizes with `clamp()`.
- Style: bold dark hero with product imagery, image-led product cards (soft shadow, 12px radius, lift on hover), generous spacing, subtle reveal-on-scroll.
- Respect `prefers-reduced-motion`.

## Responsive (hard requirements)
- Mobile-first CSS. Test widths: 360, 768, 1024, 1440. No horizontal scroll at any width.
- `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Product grid: 1 col <600px, 2 cols 600–1023px, 3–4 cols ≥1024px (CSS grid `auto-fill, minmax`).
- Logo height: 88px desktop, 64px tablet (<1024px), 52px mobile (<600px). Source `assets/logo.webp` (fallback `logo.png`).
- Mobile nav: hamburger drawer, closes on link tap; sticky header; scroll-spy.
- Touch targets ≥44px. Floating WhatsApp button bottom-right on all screens.

## Page sections (single page, in order)
Header/nav → Hero (tagline, 2 CTAs: "Get a Quote" on WhatsApp, "Call Now") → Trust strip (Sales • Installation • Configuration • Service • AMC; verticals: Offices, Industries, Schools, Hospitals, Commercial, Residential) → Products & Services grid → Brands We Partner With → Why Us / AMC → Enquiry form → Contact + map link → Footer.

## Products grid – EXACT order
Card title — subtitle. Image from the matching folder.
1. Epabx — IP EPABX / Intercom Systems (`epabx`)
2. Ip CCTV — IP CCTV Camera Setup & Surveillance (`cctv`)
3. Biometric — Face Recognition Biometric Attendance (`face`)
4. Door access control — Door Access Control Systems (`access`)
5. Video Door phone — Video Door Phone System (NEW)
6. Smart Door lock — Smart Door Lock Systems (NEW)
7. P.A. System — AHUJA PA System & Public Address (`pa`)
8. Fire alarm system — Ravel / Agni Fire Alarm Panels (`firepanel`)
9. UPS/inverter — UPS / Inverter (`ups`)
10. Network Products — LAN Cabling & Networking (`networking`)
11. Server rack Switches patch Pannel — Server Rack & Patch Panel Setup (`serverrack`)

Then, as a compact secondary list: Fire Detectors & Fire Alarm Systems, CCTV Cabling & Installation, Telephone Cabling, Fire Alarm Detector Cabling, PA System Cabling, Electrical Cabling, System Installation/Configuration/Maintenance, AMC – Annual Maintenance Contracts.
Footer "Products & Services" links and the form `<select>` must use the same order (plus the secondary list, plus "Other").
New categories have no images yet: use a clean SVG placeholder card; log in `credits.html` when real images are added.

## Brands We Partner With
7 logos, responsive grid (2 cols mobile, 4 tablet, 7 or 4+3 desktop). Original brand assets in `public/assets/images/brands/`: cpplus.webp, prama.png, securus.webp, onetouch.webp, panasonic.svg, crystal-epabx.gif, syntel.png — sourced from official brand websites (Panasonic via Wikimedia Commons); full color with subtle lift on hover.

## Enquiry → WhatsApp (replace mailto entirely)
Fields: Name*, Mobile*, Email, Product/Service* (select), City/Location, Message*.
On submit (JS, no backend):
1. Validate required fields; mobile = 10 digits (strip spaces, +91). Show inline errors, no `alert()`.
2. Build text and open `https://wa.me/919623007657?text=` + `encodeURIComponent(text)` in a new tab (`noopener`).
3. Text template (line breaks as `\n`):
   `New Enquiry – Balaji Infotech website`
   `Name: …` / `Mobile: …` / `Email: …` / `Interested in: …` / `Location: …` / `Message: …`
4. Show a success note with a fallback link "Tap here if WhatsApp didn't open". Use `window.location` on iOS if popup is blocked.
5. Also wire: floating WhatsApp button and hero/product "Get Quote" buttons (`wa.me` link with prefilled "Hi, I want a quote for <product>").
6. Trim and cap message length at ~800 chars.

## Business data (use verbatim, do not alter)
- Name: Balaji Infotech – All IT Solutions | Tagline: Complete IT, Security & Communication Solutions | One-liner: One Stop Solution for Your IT & Security Needs
- Contact person: Kiran Sondkar
- Address: Plot No.505 & 506, Shop No. H, Ground Floor, Sai Darshan Apartment, Rameshwar Mitra Mandal, Behind Bank Of Maharashtra, Parvati, Pune, Maharashtra 411009
- Mobile: +91 9623007657, +91 9011904921 | WhatsApp: +91 9623007657 | Landline: 020-24429191
- Email: balajiinfotech45@gmail.com (primary), kiransonkar04@gmail.com
- GST: 27CKAPS4893K1ZG | PAN: CKAPS4893K (footer)
- Social: Instagram https://www.instagram.com/balajiinfotech45 · Facebook https://www.facebook.com/share/1VLMcXfVmA/ · LinkedIn https://www.linkedin.com/company/balaji-infotech45/
- Use `tel:` links on phone numbers.

## SEO (keep)
Canonical `https://balajiinfotechs.com/`; OG title "Balaji Infotech – All IT Solutions"; OG image `assets/logo.png`; theme-color `#0a1f3a`; JSON-LD `LocalBusiness` (name, alternateName, description, telephone[], email, contactPoint, address, areaServed Pune, knowsAbout[], sameAs[]). One `<h1>`. Add meta description and `sitemap.xml`/`robots.txt`.

## Phases (stop after each)
1. **Structure**: semantic HTML for all sections, nav, footer, JSON-LD. Check: valid HTML, one h1.
2. **Styling**: tokens, header/hero/grid/brands, all breakpoints. Check: 360/768/1024/1440 with no overflow.
3. **JS**: mobile nav, scroll-spy, reveal, WhatsApp form + floating button. Check: form opens correct `wa.me` URL with encoded text.
4. **Polish**: images (WebP, lazy), contrast, reduced-motion, Lighthouse mobile ≥90, `credits.html` updated.

## Definition of done
Exact product order everywhere · all contact data intact · enquiry opens WhatsApp prefilled · no horizontal scroll · Lighthouse mobile Performance/Accessibility/SEO ≥90 · no console errors.