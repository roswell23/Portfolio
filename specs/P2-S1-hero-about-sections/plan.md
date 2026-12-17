# Implementation Plan: P2-S1 — Hero & About Sections + Owner Data Module

## 1. Technical Approach
- **Owner-Maintained Static Data Modules (`src/data/`):**
  - `src/data/socialLinks.js`: Exports `CONTACT_EMAIL` (`null` until verified by owner), `SOCIAL_LINKS` (`[{ id, label, url: null, iconKey }]`), and `getVerifiedSocialLinks()` filtering entries with truthy `url` strings.
  - `src/data/profile.js`: Exports `PROFILE` containing verified identity (`Roswell Cruz`, `Full-Stack Developer`), the required headline (`"Building Modern Digital Experiences from Frontend to Backend."`), concise summary, `featuredTech` array drawn from the confirmed stack, and structured `about` blocks (`Background`, `Education`, `Development Interests`, `Current Learning Objectives`) with zero fabricated employment history or placeholder claims.
- **Hero Section (`src/sections/Hero.jsx`):**
  - Renders `<section id="hero" className="section hero-section" aria-labelledby="hero-heading">`.
  - Displays `Roswell Cruz · Full-Stack Developer` eyebrow, single `<h1>` (`id="hero-heading"`) with `--text-display` scale, summary paragraph, primary CTA anchor buttons (`#projects` and `#contact`, `min-height: 44px`), featured tech pills, and conditional social link buttons using `getVerifiedSocialLinks()` + `lucide-react` icons (`Github`, `Linkedin`, `Globe`).
- **About Section (`src/sections/About.jsx`):**
  - Renders `<section id="about" className="section section-alt" aria-labelledby="about-heading">` using `<SectionTitle eyebrow="01 / About" title="About" titleId="about-heading" lead={PROFILE.about.lead} />`.
  - Renders a responsive 1-column (mobile) / 2-column (`>= 768px`) grid of subtle `--bg-elevated` cards with `1px solid var(--border-subtle)` and `lucide-react` icons (`User`, `GraduationCap`, `Compass`, `BookOpen`).
- **App Integration & CSS Tokens:**
  - Replace the `#hero` and `#about` placeholder sections in `src/App.jsx` with `<Hero />` and `<About />` while preserving `#skills`, `#projects`, `#journey`, and `#contact` landmarks.
  - Add `.btn`, `.btn-primary`, `.btn-secondary`, `.hero-*`, `.tech-pill`, and `.about-*` rules in `src/styles/global.css` and `src/styles/responsive.css` using CSS variables exclusively.

## 2. Planned File Changes
### Create
- `src/data/socialLinks.js` — Static social links & email module (`null` until owner-verified) + `getVerifiedSocialLinks()`.
- `src/data/profile.js` — Static profile, hero copy, featured tech, and structured About blocks.
- `src/sections/Hero.jsx` — Hero section with single `<h1>`, headline, CTAs, featured tech, and conditional social links.
- `src/sections/About.jsx` — About section with `SectionTitle` and responsive 2x2 card grid.
- `src/test/hero-about.test.jsx` — Unit/component tests for `Hero`, `About`, `socialLinks`, and `App` single-`<h1>` structure.

### Modify
- `src/styles/global.css` — Add button, hero, tech-pill, and about card styles using CSS variables.
- `src/styles/responsive.css` — Add `>= 768px` 2-column grid for `.about-grid` and desktop hero spacing.
- `src/App.jsx` — Render `<Hero />` and `<About />` inside `<main id="main-content">`.

## 3. Data & Migration Plan
None — static JS data modules in `src/data/` only.

## 4. Verification & Test Strategy
- **AC1 (Hero structure & CTAs):** Test verifies a single `<h1>` across `App`, `"Building Modern Digital Experiences from Frontend to Backend."`, `Roswell Cruz`, `Full-Stack Developer`, `#projects` and `#contact` CTA links, and `featuredTech` items.
- **AC2 (Conditional social links):** Test verifies `getVerifiedSocialLinks()` returns `[]` by default and `Hero` omits the social links list when empty, and renders `target="_blank" rel="noopener noreferrer"` links when verified URLs are passed/present.
- **AC3 (About blocks & no fabricated claims):** Test verifies `About` renders all 4 structured cards (`Background`, `Education`, `Development Interests`, `Current Learning Objectives`) without placeholder URLs or fabricated employer claims.
- **AC4 & AC5 (CSS tokens, responsiveness & build):** Run `atool verify P2-S1 --json` (`npm test` + `npm run build`).
