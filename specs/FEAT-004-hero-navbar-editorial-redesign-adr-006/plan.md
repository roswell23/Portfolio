---
artifact: plan
status: draft
version: 1
updated_at: '2026-12-15T04:04:00Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 12423989420ec0116b02685e9999237576777e011219ffd7de7fae747c7d67e4
  spec: 749b5252d88d92b2495e9b78f3fff29a20948bd6b7cb8499e59e64fc2fe35bd2
---

# Implementation Plan: FEAT-004 — Hero & Navbar Editorial Redesign (ADR-006)

## 1. Architecture & Design Approach
- **Theme & Token Discipline:** Keep all color values centralized in `src/styles/variables.css` (`[data-theme="dark"]` and `[data-theme="light"]`). Never hardcode hex/rgb values in JSX or component CSS rules outside `variables.css`.
- **Navbar (`src/components/Navbar.jsx`):**
  - Left brand block: Geometric `RC` SVG monogram + `Roswell Cruz` (bold) and `Full-Stack Developer` (muted subtitle), separated from center nav by a vertical divider (`border-right: 1px solid var(--border-subtle)`).
  - Center nav links (`NAV_LINKS`): `Home` (`#hero`, `Home` icon, default/scroll-spy active yellow underline), `About` (`#about`, `User`), `Skills` (`#skills`, `Layers`), `Projects` (`#projects`, `FolderGit2`), `Partners` (`#partners`, `Handshake`), `Journey` (`#journey`, `Compass`).
  - Right actions: Outlined pill `Download CV` (`href="/roswell-cv.pdf"`, `download="Roswell-Cruz-CV.pdf"`, `Download` icon), optional `Contact` anchor link (`#contact`), `ThemeToggle`, and mobile drawer toggle.
- **Hero (`src/sections/Hero.jsx`):**
  - Two-column asymmetric layout (`grid-template-columns: 1.15fr 0.85fr` on desktop `>= 1024px`, single-column stack on `< 1024px`).
  - **Left Column:**
    - Availability pill (`Available for Opportunities`) with pulsing dot.
    - `<h1>` headline: Line 1 `Hi, I'm` + Line 2 `Roswell Cruz` (`#FACC15` / `--accent-text` with warm glow and blinking `|` cursor).
    - Subheadline (`Full-Stack Developer — Building responsive, user-focused web experiences.`) and supporting bio.
    - Dual CTAs: solid yellow pill `View My Projects` (`Code2` + `ArrowRight` -> `#projects`) and outlined pill `Contact Me` (`Mail` -> `#contact`).
    - Bottom 3-column mini stats bar (`4+ Projects Built` with `Folder`, `100% Dedication` with `Star`, `Always Learning` with `Zap`) separated by vertical hairline dividers.
  - **Right Column:**
    - Portrait stage (`display: flex; align-items: flex-end; justify-content: center; position: relative`) with ambient golden radial backlight, subtle dark architectural grid + top warm accent bar, `<img src="/roswell-portrait.png" alt="Roswell Cruz" />` with bottom fade overlay, and an `onError` fallback frame (`RC` monogram + `Portrait Ready`) so layout integrity holds even before `/roswell-portrait.png` is added to `public/`.
- **Stylesheets (`src/styles/variables.css`, `src/styles/global.css`, `src/styles/responsive.css`):**
  - Add any needed semantic tokens in `variables.css` (`--hero-name-glow`, `--hero-portrait-glow`, `--availability-bg`, `--availability-border`).
  - Implement editorial Navbar & Hero CSS classes, `@keyframes hero-cursor-blink`, and `@media (prefers-reduced-motion: reduce)` overrides.

## 2. File-by-File Plan
1. `src/styles/variables.css`: Add semantic tokens for Hero name glow, portrait radial backlight, and availability pill tint in both dark and light themes.
2. `src/styles/global.css` & `src/styles/responsive.css`: Replace `ADR-005` Hero Bento & Navbar rules with `ADR-006` Editorial Navbar & 2-column Hero + Portrait stage + 3-column stats bar rules and responsive breakpoints (`< 1024px`, `< 768px`).
3. `src/components/Navbar.jsx`: Update `NAV_LINKS` (`Home`, `About`, `Skills`, `Projects`, `Partners`, `Journey` with Lucide icons), `RC` geometric monogram + `Roswell Cruz` / `Full-Stack Developer` + vertical divider, `Download CV` pill button, and mobile drawer.
4. `src/sections/Hero.jsx`: Implement `ADR-006` Left Column (availability pill, `Hi, I'm` + glowing `Roswell Cruz` + blinking `|` cursor, subheadline/bio, `View My Projects` & `Contact Me` CTAs, 3-column stats bar) and Right Column (`/roswell-portrait.png` stage with golden backlight, grid, top bar, bottom fade, and `onError` fallback).
5. `src/test/navigation.test.jsx` & `src/test/hero-about.test.jsx`: Update unit/integration assertions for `ADR-006` Navbar & Hero elements, `onError` portrait fallback, and `Download CV` link.
6. Verification: Run `npm test` and `npm run build` to confirm all tests pass and production bundle builds cleanly.
