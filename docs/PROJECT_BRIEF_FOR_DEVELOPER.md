# PROJECT BRIEF — Balaji Infotech – All IT Solutions
**Prepared for handoff to a senior software developer**  
Source: existing static website at `balajiinfotechs.com`  
Date: 20 Dec 2026

---

## 1. Business Overview

| Field | Details |
|-------|---------|
| **Company Name** | Balaji Infotech – All IT Solutions |
| **Tagline** | Complete IT, Security & Communication Solutions |
| **One-liner** | One Stop Solution for Your IT & Security Needs |
| **Core promise** | Sales • Installation • Configuration • Service • AMC (Annual Maintenance Contracts) |
| **Target verticals** | Offices, Industries, Schools, Hospitals, Commercial Buildings, Residential Projects |
| **Location** | Pune, Maharashtra, India |
| **Contact person** | Kiran Sondkar |
| **Website** | https://balajiinfotechs.com |

---

## 2. Contact & Legal Details

| Field | Value |
|-------|-------|
| **Office Address** | Plot No.505 & 506, Shop No. H, Ground Floor, Sai Darshan Apartment, Rameshwar Mitra Mandal, Behind Bank Of Maharashtra, Parvati, Pune, Maharashtra 411009, India |
| **Landmark** | Behind Bank Of Maharashtra, Rameshwar Mitra Mandal, Parvati-411009 |
| **City / Pin** | Pune, Maharashtra 411009 |
| **Mobile** | +91 9623007657 / +91 9011904921 |
| **What'sApp** | +91 9623007657 |
| **Office (Landline)** | 020-24429191 |
| **Email** | balajiinfotech45@gmail.com (primary) |
| **Email (alt)** | kiransonkar04@gmail.com |
| **GST** | 27CKAPS4893K1ZG |
| **PAN** | CKAPS4893K |
| **Social** | Instagram: https://www.instagram.com/balajiinfotech45 <br> Facebook: https://www.facebook.com/share/1VLMcXfVmA/ <br> LinkedIn: https://www.linkedin.com/company/balaji-infotech45/ |

---

## 3. Products & Services (required order)

The product grid must be rendered **exactly** in this order:

1. **Epabx** — IP EPABX / Intercom Systems  
2. **Ip CCTV** — IP CCTV Camera Setup & Surveillance  
3. **Biometric** — Face Recognition Biometric Attendance Systems  
4. **Door access control** — Door Access Control Systems  
5. **Video Door phone** — Video Door Phone System *(new category)*  
6. **Smart Door lock** — Smart Door Lock Systems *(new category)*  
7. **P.A. System** — AHUJA PA System & Public Address Solutions  
8. **Fire alarm system** — Ravel / Agni Fire Alarm System Panels  
9. **UPS/inverter** — UPS / Inverter  
10. **Network Products** — LAN Cabling & Networking  
11. **Server rack Switches patch Pannel** — Network Server Rack & Patch Panel Setup  

Additional existing categories (keep after the 11 above):
- Fire Detectors & Fire Alarm Systems
- CCTV Cabling & Installation
- Telephone Cabling
- Fire Alarm Detector Cabling
- PA System Cabling
- Electrical Cabling
- System Installation, Configuration & Maintenance
- AMC – Annual Maintenance Contracts


---

## 4. Brand Partners (logo lineup)

A "Brands We Partner With" section must display these 7 brand logos (grayscale by default, full color on hover):

1. CP PLUS CCTV  
2. PRAMA CCTV  
3. SECURUS CCTV  
4. ONE TOUCH  
5. Panasonic  
6. Crystal Epabx  
7. Syntel Epabx System  

> Note: Brand logo files do not currently exist as real images. SVG wordmark placeholders were created at `assets/images/brands/`. The developer should replace these with official brand PNG/SVG assets when provided.

---

## 5. Website Structure & Pages

- Take inspiration from https://www.hikvision.com/en/
- Make a professional IT product related web design
- Search top 10 companies in this field or related and get design ideas from them


---

## 6. Technical Stack (current implementation)

- **HTML5** — single-page `index.html` + `credits.html`
- **CSS3** — `assets/css/styles.css` (custom, no framework)
- **JavaScript** — vanilla ES5-style `assets/js/script.js` (no jQuery/build step)
- **Fonts** — Google Fonts: Inter (body), Poppins (headings)
- **Icons** — inline SVG (no icon font)
- **Images** — PNG/JPG/WebP under `assets/images/<category>/`; logos under `assets/`
- **Hosting** — static site (`.nojekyll` present, suggests GitHub Pages)
- **Schema** — JSON-LD `LocalBusiness` markup in `<head>`
- **Build tooling** — none (no Node build)

**Recommended for rebuild:** keep it static (HTML/CSS/JS) or move to a lightweight static generator; no backend is currently required because the contact form opens a `mailto:` link.

---


## 8. Design / Visual Requirements (from user request)

### Logo sizing (taskbar / hero)
- Desktop logo height: **88px** (was 62px)
- Tablet logo height: **64px**
- Mobile logo height: **52px**
- Source file: `assets/logo.png` (600×282); high-res source available at `docs/source-assets/Logo_Balaji Infotech.png` (2400×1500)

### UI/UX inspiration
- Reference sites: https://cpplusworld.com and https://www.hikvision.com/en/
- Desired direction: B2B security/IT feel — dark navy header/footer, bold hero, image-led product cards, partner-logo bar, clean sections
- Keep existing brand palette (navy `#0a1f3a`, blue `#0071c5`, red `#c8102e`) — do not swap factual copy or brand identity

### Brand logo bar
- Section: "Brands We Partner With"
- 7 logos in a responsive grid
- Grayscale default → color on hover, subtle card shadow, translateY lift on hover

---

## 9. Assets & Media Inventory

### Logos
- `assets/logo.png` — 600×282 (main logo)
- `assets/logo.webp` — 600×282
- `assets/logo-mobile.webp` — 300×141
- `docs/source-assets/Logo_Balaji Infotech.png` — 2400×1500 (high-res source)
- `docs/source-assets/Logo_Balaji Infotech.jpg` / `.cdr` / `.pdf` — source files
- `assets/images/brands/*.svg` — 7 brand wordmark placeholders (cpplus, prama, securus, onetouch, panasonic, crystal-epabx, syntel)

### Product imagery (reference images from Internet or Unsplash in 4K quality)
Categories and counts:
| Folder | Images |
|--------|--------|
| cctv | 5 |
| epabx | 5 |
| face | 5 |
| access | 5 |
| pa | 5 |
| firepanel | 4 |
| firedetector | 4 |
| ups | 5 |
| networking | 5 |
| serverrack | 5 |
| cabling | 5 |
| telephone | 4 |
| electrical | 4 |

> All reference imagery is CC-licensed (CC0 / CC BY / CC BY-SA). See `credits.html` for full attribution table. Business-specific photography should replace these before production launch.

---

---

## 11. SEO / Metadata (from `<head>`)

- Canonical: `https://balajiinfotechs.com/`
- OG title: "Balaji Infotech – All IT Solutions"
- OG image: `https://balajiinfotechs.com/assets/logo.png` (400×400)
- Theme color: `#0a1f3a`
- JSON-LD `LocalBusiness` with name, alternate name, description, telephone array, email, contactPoint, postal address, areaServed (Pune), knowsAbout array, sameAs social URLs

---

## 12. Suggested Handoff Checklist for Developer

- [ ] Rebuild product grid in the exact 11-category order (plus new Video Door Phone & Smart Door Lock cards)
- [ ] Add "Brands We Partner With" section with 7 logos; source real brand assets
- [ ] Enlarge taskbar/logo to 88px desktop (64px tablet, 52px mobile)
- [ ] Reorder footer "Products & Services" links to match new sequence
- [ ] Add Video Door Phone & Smart Door Lock to contact form `<select>` options
- [ ] Preserve all contact details, GST/PAN, schema markup, and social links
- [ ] Keep reveal animations, sticky nav, scroll-spy, mailto form behavior
- [ ] Replace Wikimedia reference images with client photography; update `credits.html`
- [ ] Test mobile menu, smooth scroll, form mailto, and reduced-motion mode

---

**Files to hand over:** `index.html`, `assets/css/styles.css`, `assets/js/script.js`, `credits.html`, `assets/` (all images + logos), `docs/businessinfo.txt`, `docs/links.txt`, `docs/PROJECT_BRIEF_FOR_DEVELOPER.md`
