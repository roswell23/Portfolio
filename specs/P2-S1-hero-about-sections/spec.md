---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-14T11:42:23Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 62d57d83300c46b1f10717dc36b4d8be41917f443f43a1ac5ac81624c28dbf17
---

# Specification: P2-S1 — Hero & About Sections + Owner Data Module

## 1. Traceability
- **Roadmap Phase:** `PHASE-2` — Portfolio Content Sections & Client-Side Data Modules
- **Specification ID:** `P2-S1`
- **Depends On:** `P1-S3`
- **Project Context References:** Section 4.2 (Home / Hero, About), Section 4.3 (Content & Development Rules), ADR-001
- **Design System References:** Section 2 (Color Tokens), Section 3 (Typography), Section 4 (Spacing & Layout), Section 6 (Component & Layout Patterns)

## 2. Objective & Scope
Implement the `Hero` introduction and `About` section backed by owner-maintained static data modules (`src/data/profile.js` and `src/data/socialLinks.js`), with strict conditional rendering so unverified personal URLs, emails, or employment claims are never fabricated or displayed.

### In Scope
- `src/data/socialLinks.js`:
  - Static data module exporting `CONTACT_EMAIL` (default `null` until supplied by owner) and `SOCIAL_LINKS` (entries with `id`, `label`, `url`, `iconKey`; `url` defaults to `null` until owner-verified).
  - Helper `getVerifiedSocialLinks()` returning only entries with a non-empty `url`.
- `src/data/profile.js`:
  - Static data module exporting `PROFILE` with verified identity (`name: 'Roswell Cruz'`, `title: 'Full-Stack Developer'`, `headline: 'Building Modern Digital Experiences from Frontend to Backend.'`, concise summary, `featuredTech` from the confirmed tech stack, and structured `about` blocks for `Background`, `Education`, `Development Interests`, and `Current Learning Objectives` with optional `detail` fields).
- `src/sections/Hero.jsx`:
  - Semantic `<section id="hero" className="section hero-section" aria-labelledby="hero-heading">`.
  - Displays `Roswell Cruz` and `Full-Stack Developer` identifier, single `<h1>` (`id="hero-heading"`) rendering `"Building Modern Digital Experiences from Frontend to Backend."`, short summary, primary CTA anchors (`#projects` and `#contact`) with `>= 44px` touch height, featured technologies list, and conditional social link buttons rendered only when `getVerifiedSocialLinks()` is non-empty.
- `src/sections/About.jsx`:
  - Semantic `<section id="about" className="section section-alt" aria-labelledby="about-heading">`.
  - Uses `<SectionTitle eyebrow="01 / About" title="About" titleId="about-heading" ... />`.
  - Renders structured cards for developer background, educational background, development interests, and current learning objectives from `PROFILE.about`, omitting any unverified/null sub-fields cleanly.
- `src/App.jsx` & `src/styles/global.css` / `src/styles/responsive.css`:
  - Wire `<Hero />` and `<About />` into `App.jsx` while preserving `#skills`, `#projects`, `#journey`, and `#contact` landmarks.
  - Add `.btn`, `.btn-primary`, `.btn-secondary`, `.hero-*`, and `.about-*` styles using CSS variables only (zero hardcoded colors).
- Unit/component tests in `src/test/hero-about.test.jsx` covering `Hero`, `About`, conditional social link rendering, and data integrity.

### Out of Scope
- `Skills` (`P2-S2`), `Projects` (`P2-S3`), `Journey` & `Contact` (`P2-S4`).
- Inventing placeholder URLs (e.g., `github.com/example`), fake email addresses, or fabricated employment history.
- Backend APIs or dynamic CMS fetching.

## 3. Functional Requirements
1. **Single `<h1>` & Hero Content:**
   - `Hero` renders exactly one `<h1>` on the page (`id="hero-heading"`).
   - Displays `Roswell Cruz`, `Full-Stack Developer`, and the headline `"Building Modern Digital Experiences from Frontend to Backend."`.
   - Renders primary CTA anchor links to `#projects` and `#contact` with accessible labels and `min-height: 44px`.
   - Renders featured technologies from `PROFILE.featuredTech` using subtle pill/tag tokens.
2. **Conditional Social Links (`socialLinks.js`):**
   - `SOCIAL_LINKS` stores owner-verified profiles; unverified entries have `url: null`.
   - `Hero` renders social link anchors (`target="_blank" rel="noopener noreferrer"`) **only** for entries with a truthy `url`. When no verified social links exist, the social links container is omitted from the DOM.
3. **Structured About Section (`profile.js`):**
   - Renders cards for Background, Education, Development Interests, and Current Learning Objectives in a responsive grid (`1` column `< 768px`, `2` columns `>= 768px`).
   - Content avoids fabricated employment history, unverified degree/institution names, or placeholder claims.
4. **Theme, Accessibility & Responsiveness:**
   - All surfaces, text, borders, and accents use CSS variables from `src/styles/variables.css` for Light and Dark themes.
   - Zero horizontal overflow at `375px`, `768px`, and `1280px` viewports.

## 4. Data & Interface Contracts
- **`src/data/profile.js`**:
  - `PROFILE = { name, title, headline, summary, featuredTech: string[], about: { lead, items: Array<{ id, title, iconKey, description }> } }`
- **`src/data/socialLinks.js`**:
  - `CONTACT_EMAIL`: `string | null`
  - `SOCIAL_LINKS`: `Array<{ id: string, label: string, url: string | null, iconKey: string }>`
  - `getVerifiedSocialLinks()`: returns `SOCIAL_LINKS.filter((item) => Boolean(item.url))`

## 5. Edge Cases, Error Handling & Security
- **No Unverified External Links:** If `SOCIAL_LINKS` has no valid `url`, `Hero` must not render broken `href="#"` or `href=""` social links.
- **Safe External Anchors:** Any verified external link rendered must include `target="_blank"` and `rel="noopener noreferrer"`.
- **Single-H1 Accessibility:** `App.jsx` must contain only one `<h1>` across the document (inside `Hero`).

## 6. Acceptance Criteria
- [ ] `Hero` renders a single `<h1>`, `Roswell Cruz`, `Full-Stack Developer`, the headline `"Building Modern Digital Experiences from Frontend to Backend."`, primary CTA anchors (`#projects`, `#contact`), and featured technologies.
- [ ] `src/data/socialLinks.js` omits unverified personal URLs/emails (`null` by default), and `Hero` conditionally renders social links only when verified URLs are present.
- [ ] `About` renders structured background, education, interests, and current learning objective blocks from `src/data/profile.js` without fabricated employment history or placeholder personal claims.
- [ ] Both sections render cleanly in Light and Dark themes using CSS variables only, with responsive 1-column mobile / 2-column tablet+ layout for `About`.
- [ ] Existing `P1-S1`/`P1-S2`/`P1-S3` tests and new `P2-S1` tests pass (`npm test`) and `npm run build` succeeds.

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
