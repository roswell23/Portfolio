# Implementation Plan: P1-S3 — Responsive Navbar, Mobile Menu, SectionTitle & Footer

## 1. Technical Approach
- **Modular Component Shell:** Build `Navbar`, `SectionTitle`, and `Footer` as clean, presentational React components in `src/components/` styled via centralized CSS tokens in `src/styles/global.css` and `src/styles/responsive.css` (zero hardcoded colors).
- **Sticky Navigation & Mobile Drawer (`Navbar.jsx`):**
  - Sticky `<header className="site-header">` sized to `var(--header-height)` (`64px`) with `backdrop-filter: blur(12px)` and `border-bottom: 1px solid var(--border-subtle)`.
  - Uses a shared `NAV_LINKS` array (`About`, `Skills`, `Projects`, `Journey`, `Contact`) for both the desktop `<nav aria-label="Primary">` and the mobile drawer to avoid link duplication.
  - Embeds existing `<ThemeToggle theme={theme} onToggle={onToggle} />` so theme control is always visible in the header.
  - Mobile drawer (`< 768px`) state (`isMenuOpen`) controlled via a `44x44px` minimum toggle button (`aria-expanded`, `aria-controls="mobile-nav-drawer"`, `aria-label`), `Escape` keydown listener (closes drawer and returns focus to the toggle button via `useRef`), and click-to-close on anchor links.
- **Reusable Section Header (`SectionTitle.jsx`):**
  - Accepts `{ eyebrow, title, lead, titleId, className = '' }`. Conditionally renders optional `eyebrow` (`--font-mono`, uppercase, `--accent-text`) and `lead` (`--text-secondary`) without emitting empty elements.
- **Semantic Footer (`Footer.jsx`):**
  - Renders `<footer className="site-footer">` with `Roswell Cruz` attribution and internal section/top anchor links (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`).
- **App Shell & Anchor Landmarks (`App.jsx`):**
  - First focusable element: `<a href="#main-content" className="skip-link">Skip to main content</a>`.
  - `<Navbar theme={theme} onToggle={toggleTheme} />` followed by `<main id="main-content">` containing the six semantic `<section>` landmarks (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`) with `scroll-margin-top: calc(var(--header-height) + var(--space-4))` and `<Footer />`.

## 2. Planned File Changes
### Create
- `src/components/Navbar.jsx` — Sticky responsive header, desktop nav, `ThemeToggle`, and keyboard-accessible mobile drawer.
- `src/components/SectionTitle.jsx` — Reusable monospace eyebrow, `<h2>` title, and optional lead copy component.
- `src/components/Footer.jsx` — Semantic footer with attribution and internal anchor navigation.
- `src/test/navigation.test.jsx` — Unit/component tests for `Navbar`, `SectionTitle`, `Footer`, skip-link, and section landmarks.

### Modify
- `src/styles/global.css` — Add `.site-header`, `.navbar-*`, `.mobile-drawer`, `.section-title*`, `.site-footer`, and `section[id]` `scroll-margin-top` styles using CSS variables.
- `src/styles/responsive.css` — Add `>= 768px` rules to show desktop nav links and hide the mobile menu trigger/drawer.
- `src/App.jsx` — Wire `.skip-link`, `<Navbar />`, `<main id="main-content">` with all 6 anchor landmarks (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`), and `<Footer />`.

## 3. Data & Migration Plan
None — static frontend shell using local `NAV_LINKS` configuration.

## 4. Verification & Test Strategy
- **AC1 (Desktop nav + mobile drawer Escape/link close):** `src/test/navigation.test.jsx` verifies desktop anchor links & `ThemeToggle` render, mobile toggle updates `aria-expanded`, pressing `Escape` closes the drawer and restores focus to the toggle button, and clicking a drawer link closes the drawer.
- **AC2 (Skip-to-content link):** Test verifies `.skip-link` is rendered with `href="#main-content"` as the first link before `<header>`/`<main>`.
- **AC3 (`SectionTitle`):** Test verifies `eyebrow`, `title` (`<h2>`), and `lead` render when passed and omit empty nodes when omitted.
- **AC4 (`Footer` & 6 landmarks):** Test verifies `<footer>` and `#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact` landmarks exist inside `<main id="main-content">`.
- **AC5 & AC6 (CSS tokens, responsiveness, build):** Run `atool verify P1-S3 --json` (`npm test` + `npm run build`).
