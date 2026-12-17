---
artifact: fix
status: approved
version: 2
updated_at: '2026-12-16T02:58:04Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 7ddc483417829cd56a29de0fdb3c028f1059052d5a8cb9e4fecdb41973a0cfe1
---

# Bug Fix: FIX-002 — Rebuild About Section with Client-Focused Terminal, Services, PERN & Process

## 1. Traceability & Context Links
- **Fix ID:** `FIX-002`
- **Related Spec / Feature:** `P2-S1` / `FEAT-001` / `FEAT-003`
- **Affected Invariants:** `docs/context/project-context.md` (Section 4.1 Light/Dark Theme System via centralized CSS variables, Section 4.2.2 About — owner-verified copy with no invented facts/employment, Section 7 Accessibility — single `<h1>` per page, semantic HTML, `prefers-reduced-motion`), `docs/design/design-system.md`, `src/test/seo-a11y-build.test.jsx` (zero hardcoded hex/rgb colors outside `src/styles/variables.css`).

## 2. Verbatim Raw Bug Report
> `Build the "About" section of my developer portfolio as a React component. It is for prospective clients, with a clean, techy look.`
>
> `ABOUT ME (use only this info, don't invent facts, stats or tools)`
> `- Frontend & Full-Stack Developer from Cavite, Philippines`
> `- Studying at Cavite State University–Tanza`
> `- I love creating beautiful, functional web experiences that make a difference`
> `- My goal is to combine technical expertise with creative design to build engaging digital solutions`
> `- Stack: PERN (PostgreSQL, Express.js, React, Node.js)`
>
> `TECH STACK FOR THIS SECTION`
> `React (functional components and hooks), plain CSS with CSS variables (or Tailwind if my project already uses it). Keep the content in a single data object at the top of the file so I can edit the text easily. The section is static, so it needs no backend.`
>
> `VISUAL STYLE`
> `- Dark-first, near-black background with a warm tint (#0f0f0d). Cards use a slightly lighter surface (#161613) with 1px borders (#2b2a22) and 12px radius.`
> `- Single amber accent (#f5b50a), used for labels, icons, the primary button and the active step.`
> `- Faint 48px grid in the page background that fades out toward the edges.`
> `- Fonts: Space Grotesk for headings, Inter for body text, JetBrains Mono for labels, the terminal and tags.`
> `- Section label above the title: "[ 01 // ABOUT ]" in small uppercase monospace with letter-spacing.`
> `- Also provide a light theme through CSS variables, using prefers-color-scheme.`
>
> `LAYOUT (top to bottom, max-width about 1100px)`
> `1. Header: the label, a client-focused H1 ("Web experiences that look good and work well."), and a one-line intro.`
> `2. Hero row, two columns (stacked on mobile):`
> `   - Left: terminal window with three dots, the title "about.sh", and lines like ~/portfolio $ whoami, cat what-i-do.txt, cat stack.txt (output: PostgreSQL · Express · React · Node.js), ending with a blinking cursor.`
> `   - Right: "availability.json" panel with rows for Status (green pulsing dot, "Open for projects"), Based in, Stack (PERN), and Education.`
> `3. "What I can build for you" (tag 01.1 // SERVICES): three cards with a line icon, title, short description and small mono chips:`
> `   - Responsive websites (chips: Landing pages, Portfolios)`
> `   - Frontend interfaces (chips: React, UI design)`
> `   - Full-stack web apps (chips: PostgreSQL, Express, Node.js)`
> `4. "Built with the PERN stack" strip: four small tiles for PostgreSQL (database), Express.js (API), React (interface) and Node.js (server). Each tile has its name, a one-word role and a simple line icon, with no brand logos.`
> `5. "How we'll work together" (tag 01.2 // PROCESS): a horizontal 4-step timeline (Discuss, Design, Build, Launch) with dots on a line. Stack it on mobile.`
> `6. Closing CTA panel with an amber border: "Have a project in mind?", a short sentence, and a "Let's talk →" button linking to #contact.`
>
> `INTERACTION AND POLISH`
> `- Cards lift 2px and their border turns amber on hover.`
> `- The cursor blinks and the status dot pulses. Respect prefers-reduced-motion.`
> `- Visible keyboard focus states, semantic HTML (section, ol, dl), and good contrast.`
> `- Everything must be visible on load, with no content hidden behind scroll animations.`
> `- Don't use emojis, stock gradients or generic purple-blue styling.`
>
> `OUTPUT`
> `Give me the complete, ready-to-paste code. Keep the colors as CSS variables at the top so I can change them easily.`

## 3. Symptom & Reproduction
- **Observed Behavior:**
  - `src/sections/About.jsx` currently renders a 4-card Bento grid (`Developer Background`, `Educational Background`, `Development Interests`, `Current Learning Objectives`) sourced from `PROFILE.about` in `src/data/profile.js`.
  - It lacks a client-focused structure (`about.sh` terminal, `availability.json` `<dl>` panel, `01.1 // SERVICES` cards, PERN stack strip, `01.2 // PROCESS` 4-step `<ol>` timeline, and `#contact` closing CTA panel).
- **Expected Behavior:**
  - `#about` renders a client-focused, techy React section using a single editable data object (`ABOUT_DATA`), semantic HTML (`<section>`, `<dl>`, `<ol>`), `lucide-react` line icons, Light/Dark theme support via CSS variables, `prefers-reduced-motion` support, zero emojis/stock gradients, and immediate visibility on load.
- **Reproduction Steps:**
  1. Open the portfolio and scroll to `#about`.
  2. Observe the generic 4-card overview grid instead of the client-focused terminal, availability, services, PERN strip, process timeline, and `#contact` CTA.

## 4. Root Cause Analysis
- **Location:**
  - `src/sections/About.jsx` (`About` component)
  - `src/styles/global.css` (`.about-bento`, `.about-card`, etc.)
  - `src/styles/responsive.css` (`.about-bento-*` rules)
  - `src/test/hero-about.test.jsx` (`renders About section with structured background, education, interests, and objectives` and `renders exactly one H1 across the entire App shell`)
- **Why It Happens:**
  - `About.jsx` was originally built as a general 4-card bio Bento grid (`P2-S1` / `FEAT-001`), whereas the developer now wants `#about` structured specifically for prospective clients with verifiable facts only.

## 5. Surgical Fix Plan & Scope Boundaries
### In Scope (Files & Changes)
- `src/styles/variables.css`: Add scoped `--about-*` CSS variables (`--about-bg: #0f0f0d`, `--about-surface: #161613`, `--about-border: #2b2a22`, `--about-accent: #f5b50a`, `--about-accent-soft`, `--about-grid-line`, etc.) for dark mode and matching Light theme equivalents under `[data-theme="light"]` so zero hardcoded hex/rgb colors appear outside `variables.css`.
- `src/sections/About.jsx`: Rebuild `About` with a single editable `ABOUT_DATA` object at the top of the file (using only verified facts from the prompt), `[ 01 // ABOUT ]` eyebrow + `<h2>` (`id="about-heading"`, `"Web experiences that look good and work well."`) + one-line intro, 2-column `about.sh` terminal + `availability.json` `<dl>` panel, `01.1 // SERVICES` 3-card grid, `Built with the PERN stack` 4-tile strip (Lucide line icons only), `01.2 // PROCESS` 4-step `<ol>` timeline (`Discuss`, `Design`, `Build`, `Launch`), and closing `#contact` CTA panel (`Let's talk →`).
- `src/styles/global.css` & `src/styles/responsive.css`: Add `.about-*` layout (`max-width: 1100px`), faint 48px fading grid background, terminal window, `<dl>` panel, services cards, PERN strip, horizontal/stacked process timeline, hover lift (`-2px`) + amber border, blinking cursor, pulsing status dot, and `prefers-reduced-motion` support using `--about-*` and existing `--font-sans` / `--font-mono` tokens.
- `src/test/hero-about.test.jsx`: Update the About section test to verify `about.sh`, `availability.json`, 3 service cards, 4 PERN tiles, 4-step `<ol>` process timeline, `#contact` CTA, and single-`<h1>` invariant across `App`.

### Out of Scope
- No fabricated stats, client names, dates, or employment history.
- No emojis, stock gradients, or generic purple-blue styling.
- No changes to unrelated sections (`Hero`, `Skills`, `Projects`, `Partners`, `Journey`, `Contact`).

## 6. Regression Test Plan & Verification Criteria
- [ ] `#about` renders all 6 layout blocks (`Header` with `<h2>`, `about.sh` + `availability.json`, `01.1 // SERVICES`, `PERN` 4-tile strip, `01.2 // PROCESS`, `#contact` CTA) with all content visible on load.
- [ ] Scoped `--about-*` warm-amber CSS variables live in `src/styles/variables.css` for both Light and Dark themes (zero hardcoded hex/rgb values in `global.css`, `responsive.css`, or `About.jsx`).
- [ ] Only verified facts (`Cavite, Philippines`, `Cavite State University–Tanza`, `PERN`, etc.) are used; zero emojis, stock gradients, or fabricated claims.
- [ ] Single `<h1>` invariant across `App`, existing `--font-sans` / `--font-mono` typography, and `prefers-reduced-motion` are preserved.
- [ ] Updated `src/test/hero-about.test.jsx` passes and `npm run build` succeeds.

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
