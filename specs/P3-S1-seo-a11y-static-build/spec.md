---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-14T12:37:14Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 62d57d83300c46b1f10717dc36b4d8be41917f443f43a1ac5ac81624c28dbf17
---

# Specification: P3-S1 — SEO Metadata, Accessibility Polish & Static Production Build

## 1. Traceability
- **Roadmap Phase:** `PHASE-3` — SEO, Accessibility & Static Production Build
- **Specification ID:** `P3-S1`
- **Depends On:** `P2-S1`, `P2-S2`, `P2-S3`, `P2-S4`
- **Project Context References:** Section 5 (Static Website Restrictions & Deployment Target), Section 7 (Accessibility, Performance & SEO)
- **Design System References:** Sections 7, 8, 9 (Accessibility & Responsiveness, Motion & Micro-Interactions, Explicit Anti-Patterns)

## 2. Objective & Scope
### In Scope
- Finalize `index.html` SEO and OpenGraph metadata (`author`, `color-scheme`, `og:type`, `og:title`, `og:description`, `og:site_name`, `twitter:card`) without fabricating unverified deployment URLs or OpenGraph images.
- Add comprehensive cross-section accessibility, heading-hierarchy, design-token, and static-build verification tests in `src/test/seo-a11y-build.test.jsx`.
- Verify `npm test` and `npm run build` produce a clean, strictly static `dist/` output with root-relative asset paths (`base: '/'`) suitable for Vercel, Netlify, or GitHub Pages.

### Out of Scope
- Fabricating an unverified canonical `og:url` or `og:image` before deployment.
- Adding SSR, server-side routes, or backend services.

## 3. Functional Requirements
1. **SEO & OpenGraph Metadata (`index.html`):**
   - Preserve `<html lang="en" data-theme="dark">`, `<meta charset="UTF-8" />`, viewport meta, `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`, `<title>Roswell Cruz | Full-Stack Developer</title>`, and the flash-free inline theme script.
   - Include:
     - `<meta name="author" content="Roswell Cruz" />`
     - `<meta name="color-scheme" content="dark light" />`
     - `<meta property="og:type" content="website" />`
     - `<meta property="og:site_name" content="Roswell Cruz Portfolio" />`
     - `<meta property="og:title" content="Roswell Cruz | Full-Stack Developer" />`
     - `<meta property="og:description" content="Roswell Cruz — Full-Stack Developer Portfolio. Building modern digital experiences from frontend to backend." />`
     - `<meta name="twitter:card" content="summary" />`
2. **Cross-Section Accessibility & Token Audit (`src/test/seo-a11y-build.test.jsx`):**
   - Verify semantic landmarks in `<App />`: `<header>`, `<nav aria-label="Primary">`, `<main id="main-content">`, `<footer>`, and all 6 `<section aria-labelledby="...">` elements (`hero`, `about`, `skills`, `projects`, `journey`, `contact`).
   - Verify single `<h1>` and sequential heading hierarchy across all rendered headings (no skipped levels, e.g., `h1 -> h3` without an intervening `h2`).
   - Verify skip-to-content link points to `#main-content`.
   - Verify `index.html` contains required SEO & OpenGraph tags and the flash-free theme script.
   - Verify zero hardcoded hex/rgb colors exist in `src/components/`, `src/sections/`, `src/styles/global.css`, or `src/styles/responsive.css` (all colors come from `src/styles/variables.css`).
3. **Static Production Build Verification:**
   - Run `npm run build` (via `atool verify P3-S1 --json`) and verify `dist/index.html` exists, references root-relative `/assets/` and `/favicon.svg` paths, and contains no server-side artifacts.

## 4. Data & Interface Contracts
- `index.html`: Static HTML5 document entry point with SEO/OpenGraph `<meta>` tags and root-relative Vite entry `/src/main.jsx`.

## 5. Edge Cases, Error Handling & Security
- **No Unverified URLs:** Omit `og:url` and `og:image` until an actual deployment domain and OG image asset exist.
- **Static-Only Output:** Production `dist/` contains only static `.html`, `.css`, `.js`, and `.svg` files.

## 6. Acceptance Criteria
- [ ] `index.html` includes complete SEO title, description, author, color-scheme, and OpenGraph/Twitter metadata without fabricated URLs
- [ ] Single `<h1>`, sequential heading hierarchy, semantic landmarks, skip-link, and zero hardcoded component/global CSS colors are verified by automated tests
- [ ] `npm test` and `npm run build` pass with zero errors, and `dist/` contains strictly static assets with root-relative paths

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
