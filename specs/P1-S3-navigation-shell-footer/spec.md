---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-14T11:26:20Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 62d57d83300c46b1f10717dc36b4d8be41917f443f43a1ac5ac81624c28dbf17
---

# Specification: P1-S3 — Responsive Navbar, Mobile Menu, SectionTitle & Footer

## 1. Traceability
- **Roadmap Phase:** `PHASE-1` — Core Foundation, Theme System & Layout Shell
- **Specification ID:** `P1-S3`
- **Depends On:** `P1-S2`
- **Project Context References:** Section 4.2 (Website Sections & Navigation), Section 7 (Non-Functional Requirements — Responsiveness & Accessibility)
- **Design System References:** Section 6 (Component & Layout Patterns), Section 7 (Accessibility & Landmarks)

## 2. Objective & Scope
Build the single-page anchor navigation shell, keyboard-accessible mobile drawer, reusable `SectionTitle` primitive, skip-to-content link, and semantic `Footer`, and wire the six section anchor landmarks (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`) in `App.jsx`.

### In Scope
- `src/components/Navbar.jsx`:
  - Sticky `<header>` with `64px` height, translucent surface (`--bg-elevated`) with `backdrop-filter: blur(12px)`, and `1px solid var(--border-subtle)` bottom border.
  - Brand link (`href="#hero"`) displaying `Roswell Cruz`.
  - Desktop (`>= 768px`) horizontal `<nav aria-label="Primary">` with anchor links: `#about` (`About`), `#skills` (`Skills`), `#projects` (`Projects`), `#journey` (`Journey`), `#contact` (`Contact`).
  - Integrated `<ThemeToggle theme={theme} onToggle={onToggle} />` inside the navbar actions area.
  - Mobile (`< 768px`) hamburger toggle button (`Menu` / `X` from `lucide-react`) with `44x44px` minimum touch target, `aria-expanded`, `aria-controls`, and `aria-label`.
  - Mobile navigation drawer that opens/closes cleanly, closes on `Escape` key press, closes when any navigation link is clicked, and returns focus to the toggle button when closed via `Escape`.
- `src/components/SectionTitle.jsx`:
  - Reusable section header primitive accepting `eyebrow` (optional string), `title` (required string, rendered as `<h2>`), `lead` (optional string), and optional `id` / `className`.
  - Monospace uppercase eyebrow (`12px`, `--font-mono`, `--accent`), crisp `<h2>` (`--font-display`), and optional muted lead paragraph (`--text-secondary`).
- `src/components/Footer.jsx`:
  - Semantic `<footer>` landmark with `1px solid var(--border-subtle)` top border, developer attribution (`Roswell Cruz`), and compact anchor navigation back to top/sections.
  - Zero fabricated social URLs or personal email links (only internal anchor links or verified data when supplied later).
- `src/App.jsx` & `src/styles/global.css` / `src/styles/responsive.css`:
  - `.skip-link` (`Skip to main content`) targeting `#main-content` as the first focusable element inside the app shell.
  - `<main id="main-content">` containing the six semantic section anchor landmarks (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`) with `scroll-margin-top` accounting for the `64px` sticky navbar.
- Unit/component tests in `src/test/navigation.test.jsx` covering `Navbar` (desktop links, mobile drawer toggle, `Escape` close, link-click close), `SectionTitle`, `Footer`, and `App` landmarks/skip-link.

### Out of Scope
- Full content and data-driven sections for Hero, About, Skills, Projects, Journey, and Contact (implemented in `P2-S1` through `P2-S4`).
- Multi-page client-side routing (`react-router`) or server-side navigation.
- Third-party analytics, scroll-spy libraries, or animation libraries.

## 3. Functional Requirements
1. **Skip-to-Content Link:**
   - Must be the first focusable element on the page, linking to `#main-content`.
   - Visually hidden by default (`.skip-link`), becoming clearly visible with high-contrast styling on `:focus`.
2. **Sticky Navbar & Anchor Navigation:**
   - Renders a `<header>` containing a `<nav aria-label="Primary">` with links to `#about`, `#skills`, `#projects`, `#journey`, and `#contact`, plus a brand link to `#hero`.
   - Embeds `<ThemeToggle />` so theme switching remains accessible on both desktop and mobile viewports.
   - Section anchor targets use `scroll-margin-top` (>= `72px`) so sticky header never obscures section headings upon anchor jump.
3. **Mobile Navigation Drawer (`< 768px`):**
   - Below `768px`, desktop nav links are hidden and replaced by a mobile menu toggle button (`min-width: 44px; min-height: 44px`).
   - Clicking the toggle button opens/closes the mobile drawer and updates `aria-expanded` (`true`/`false`) and `aria-label` (`Open navigation menu` / `Close navigation menu`).
   - Pressing `Escape` while the drawer is open closes the drawer and restores focus to the mobile menu toggle button.
   - Clicking any anchor link inside the mobile drawer closes the drawer so the target section is unobstructed.
4. **SectionTitle Primitive:**
   - Renders `eyebrow` (when provided) in monospace uppercase, `<h2>` with `title`, and `lead` paragraph (when provided).
   - Supports optional `id` on the `<h2>` so parent `<section aria-labelledby={...}>` landmarks can reference it cleanly.
5. **Semantic Footer:**
   - Renders a `<footer>` landmark with `Roswell Cruz` copyright/attribution and quick section/top anchor links.
6. **Responsive & Theme Compliance:**
   - All components use CSS custom properties from `src/styles/variables.css` exclusively (zero hardcoded hex/rgb colors).
   - Zero horizontal overflow at `375px`, `768px`, and `1280px` viewports.
   - Respects `prefers-reduced-motion: reduce`.

## 4. Data & Interface Contracts
- **`NAV_LINKS` constant** (in `src/components/Navbar.jsx` or shared constant):
  ```js
  [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#journey', label: 'Journey' },
    { href: '#contact', label: 'Contact' },
  ]
  ```
- **`Navbar({ theme, onToggle })`**:
  - `theme`: `'dark' | 'light'`
  - `onToggle`: `() => void`
- **`SectionTitle({ eyebrow, title, lead, titleId, className = '' })`**:
  - `eyebrow?`: `string`
  - `title`: `string`
  - `lead?`: `string`
  - `titleId?`: `string`
  - `className?`: `string`
- **`Footer()`**: No required props; renders static attribution and anchor links.

## 5. Edge Cases, Error Handling & Security
- **Repeated Rapid Toggles / Resize:** Pressing `Escape` when the mobile menu is closed is a no-op and does not steal focus.
- **Missing Optional Props in `SectionTitle`:** Omitting `eyebrow` or `lead` must not render empty `<p>` or `<span>` elements.
- **Static & Zero-Secret Safety:** No external URLs, third-party scripts, or fabricated personal details are included in the shell or footer.

## 6. Acceptance Criteria
- [ ] Desktop navigation renders horizontal anchor links (`#about`, `#skills`, `#projects`, `#journey`, `#contact`), brand link (`#hero`), and `<ThemeToggle />`; mobile (`< 768px`) collapses into a keyboard-accessible menu drawer that closes on `Escape` or link selection.
- [ ] Skip-to-content link is the first keyboard-focusable element and targets `#main-content`.
- [ ] `SectionTitle` renders optional monospace eyebrow, `<h2>` title, and optional lead copy without empty DOM nodes when omitted.
- [ ] Semantic `<footer>` and all six section anchor landmarks (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`) are rendered in `App.jsx` with `scroll-margin-top` clearance.
- [ ] No horizontal overflow occurs across `375px`, `768px`, and `1280px` viewports, and all styling uses CSS variables with Light/Dark theme support.
- [ ] Unit/component tests (`npm test`) and production build (`npm run build`) pass cleanly.

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
