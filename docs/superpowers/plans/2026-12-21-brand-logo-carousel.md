# Brand Logo Carousel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a responsive, continuously moving brand-logo chain after “Who We Serve,” featuring the 19 unique brands from the user’s list and `assets/Brands.jpeg` with an enlarged, clear center logo.

**Architecture:** Keep the existing vanilla HTML/CSS/JavaScript site. Store authentic logos locally under `assets/brand-logos/`, preferring official vector assets and otherwise verified high-resolution originals; add a duplicated rail for seamless right-to-left motion and use a small script enhancement to highlight the card nearest the viewport center. Include a pause control and reduced-motion behavior.

**Tech Stack:** Existing static HTML, CSS, vanilla JavaScript; no added dependencies.

**Spec:** Approved design in conversation (no separate spec file).

## Global Constraints

- Place the section immediately after `#industries` (“Who We Serve”) and before `#about`.
- Include each unique name once in the content: Numeric, Meural, Hikvision, Netgear, ESSL, Matrix, Western Digital, Honeywell, Ravel, Coral Telecom, NEC, Skylink, CP Plus, Prama, Ahuja, Agni, Cisco, D-Link, Sophos.
- Use authentic brand logos only. Prefer official SVG/vector originals; use a verified, high-quality raster original if an official vector cannot be obtained. Do not generate, redraw, or upscale a logo and call it 4K.
- Store local files in `assets/brand-logos/`, using brand-based filenames (`numeric.svg`, `western-digital.svg`, `cp-plus.svg`, etc.; extension may be `.png` only when the verified source is raster).
- Record each source URL and source/verification note in `assets/brand-logos/SOURCES.md`.
- Reuse current site fonts, colors, section scaffolding, and reveal behavior. Do not add a library or change unrelated existing work.
- Preserve the supplied `assets/Brands.jpeg` and all existing user changes.
- Use only user-supplied taglines: ESSL — “Security at fingertips”; Matrix — “Telecom / Security”; Honeywell — “The power of connected”; Ravel — “Reliability at reach”. Do not invent taglines for other brands.
- Keep motion continuously right-to-left in normal mode; pause when the user requests it, when the carousel is hovered/focused, and when reduced motion is preferred.
- Make logo names available as accessible text and keep the pause control keyboard operable.

## Review Focus

- A logo source is missing, unverifiable, or points to a different brand/version: do not substitute a text rendering or generated mark; retain the card name and flag the asset for review.
- One or more source files fail to load or use an unexpected format: check every local `img` source and preserve useful alt text/fallback presentation.
- The rail loops with a visible gap or jump at the duplicate boundary: verify the repeated sequence and seamless translation at desktop and mobile widths.
- The moving/highlight behavior is unusable with reduced motion or keyboard focus: verify reduced-motion stops automatic motion and pause control works without a pointer.
- Long names/taglines or narrow viewports cause clipping: verify card width, image containment, and wrapping at mobile sizes.

---

### Task 1: Source and save verified logo assets

**Files:**
- Create: `assets/brand-logos/` with one authentic logo file per brand, named by brand.
- Create: `assets/brand-logos/SOURCES.md` with the logo filename, source URL, and source/verification note for each of the 19 brands.

**Interfaces:**
- Produces local logo paths referenced by the brand cards in Task 2.

- [ ] For each of the 19 brands, locate an official logo asset; if an official vector is unavailable, find and verify a high-quality original raster. Prefer official brand sources, then trusted archival logo sources checked against the official mark.
- [ ] Save each logo under `assets/brand-logos/` with a lowercase brand-based filename; don't alter the logo artwork or upscale raster images.
- [ ] Record all 19 source URLs and verification notes in `SOURCES.md`.
- [ ] Check that all expected files exist and that each image opens successfully; flag any brand for which no authentic usable source can be verified instead of fabricating one.

### Task 2: Add semantic brand section and cards

**Files:**
- Modify: `index.html`

**Interfaces:**
- Consumes the local paths produced by Task 1.
- Produces a section with a stable `id` (`brands`), semantic heading, 19 named cards, optional supplied taglines, and a pause/resume button for Task 3 styling/behavior.

- [ ] Add the “Our Brand Partners” section immediately after `#industries` and before `#about`.
- [ ] Add one visible accessible card per unique brand, with its local logo and text name; attach only the four user-provided taglines to their matching brands.
- [ ] Add a pause/resume button with an accessible label and state.
- [ ] Confirm all 19 unique brands occur exactly once in the source list; any visual duplication needed for the loop is handled separately and hidden from assistive technology.

### Task 3: Style and animate the continuous chain

**Files:**
- Modify: `assets/css/styles.css`
- Modify: `assets/js/script.js`

**Interfaces:**
- Consumes `.brand-track`, `.brand-card`, `[data-brand-logo]`, and the pause control added in Task 2.
- Produces a seamless right-to-left track, a scaled/clear center card state, responsive layouts, and accessible motion controls.

- [ ] Add section/card styles consistent with existing tokens and responsive breakpoints; contain logo images without cropping or recoloring them.
- [ ] Add a duplicated, aria-hidden visual sequence and transform-based continuous right-to-left loop; use a center-nearest active state to enlarge and clarify one logo at a time.
- [ ] Implement pause/resume and pause on hover/focus; do not rely on color or opacity alone to communicate the highlighted card.
- [ ] Add `prefers-reduced-motion: reduce` handling that disables automatic movement and leaves the logos readable in a usable static layout.

### Task 4: Verify the finished section

**Files:**
- No additional files expected.

- [ ] Check HTML structure and every local image path; verify the 19 unique names and 19 source records match.
- [ ] View the page at desktop and narrow/mobile widths; verify no card/logo clipping, a visually seamless loop, and a noticeably larger clear center logo.
- [ ] Verify pause/resume with keyboard and pointer, automatic pause on focus/hover, and static readable behavior with reduced motion enabled.
- [ ] Confirm unrelated dirty/untracked files remain untouched.
