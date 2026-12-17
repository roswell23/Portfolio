# Implementation Plan: P3-S1 — SEO Metadata, Accessibility Polish & Static Production Build

## 1. Technical Approach
- **SEO & OpenGraph Metadata (`index.html`):** Add `author`, `color-scheme`, `og:type`, `og:site_name`, `og:title`, `og:description`, and `twitter:card` tags alongside the existing viewport, description, favicon, title, and flash-free inline theme script. Omit `og:url` and `og:image` until an actual deployment URL and OG image asset exist.
- **Cross-Section Accessibility & Token Audit (`src/test/seo-a11y-build.test.jsx`):**
  - Render `<App />` and verify:
    - Landmarks: `<header>`, `<nav aria-label="Primary">`, `<main id="main-content">`, `<footer>`, and all 6 `<section aria-labelledby="...">` elements.
    - Heading hierarchy: exactly one `<h1>` and sequential heading levels (`currentLevel <= previousLevel + 1` for all headings).
    - Skip-link `href="#main-content"`.
  - Read `index.html` and assert SEO, OpenGraph, and FOUC script presence.
  - Scan `src/components/`, `src/sections/`, `src/styles/global.css`, and `src/styles/responsive.css` to assert zero hardcoded hex (`#[0-9a-fA-F]{3,8}`) or `rgb(`/`rgba(` color literals.
- **Static Production Build:** Run `atool verify P3-S1 --json` (`npm test` + `npm run build`) and inspect `dist/index.html` to verify root-relative `/assets/` and `/favicon.svg` static output.

## 2. Planned File Changes
### Create
- `src/test/seo-a11y-build.test.jsx` — Cross-section SEO, accessibility, heading hierarchy, and design-token audit tests

### Modify
- `index.html` — Add SEO (`author`, `color-scheme`) and OpenGraph/Twitter metadata tags

## 3. Data & Migration Plan
None — static HTML metadata and automated audit tests only.

## 4. Verification & Test Strategy
- **AC 1 (`index.html` SEO/OG metadata):** Verified by `src/test/seo-a11y-build.test.jsx`.
- **AC 2 (Single `<h1>`, sequential headings, landmarks, zero hardcoded colors):** Verified by `src/test/seo-a11y-build.test.jsx`.
- **AC 3 (Static production `dist/` build):** Verified by `atool verify P3-S1 --json` (`npm test` + `npm run build`) and inspection of `dist/index.html`.
