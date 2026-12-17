---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-14T11:02:10Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 62d57d83300c46b1f10717dc36b4d8be41917f443f43a1ac5ac81624c28dbf17
---

# Specification: P1-S1 — Vite + React Scaffold & Design Token Stylesheets

## 1. Traceability
- **Roadmap Phase:** `PHASE-1` (Core Foundation, Theme System & Layout Shell)
- **Specification ID:** `P1-S1` (`app-scaffold-css-tokens`)
- **Depends On:** None
- **Project Context References:** Section 5 (Technology Stack & Architectural Constraints), Section 6 (Static Website Restrictions), Section 7 (Non-Functional Requirements)
- **Design System References:** `docs/design/design-system.md` Sections 3, 4, 5, 7, 8, 9; `docs/design/tokens.json`

## 2. Objective & Scope
### In Scope
- Initialize the static React + Vite JavaScript frontend application inside `my-project/`.
- Configure `package.json` with `react`, `react-dom`, `lucide-react`, and Vitest/React Testing Library dev dependencies (`vite`, `@vitejs/plugin-react`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`).
- Create `vite.config.js` (root-relative static build + Vitest jsdom test config), `index.html`, `public/favicon.svg`, `src/main.jsx`, and a minimal `src/App.jsx` shell.
- Create modular CSS stylesheets in `src/styles/`:
  - `variables.css` — Light (`[data-theme="light"]`) and Dark (`[data-theme="dark"]`) semantic color tokens, typography stacks/scales, spacing scale, radii, elevation shadows, and motion timings matching `docs/design/tokens.json`.
  - `global.css` — CSS reset, semantic base typography, `:focus-visible` outlines, `.container` layout (`max-width: 1120px`), `.skip-link`, and `@media (prefers-reduced-motion: reduce)` rules.
  - `responsive.css` — Mobile-first breakpoint helpers and section spacing adjustments (`640px`, `768px`, `1024px`, `1280px`).
- Add a baseline Vitest test suite verifying `App` mounts cleanly and `variables.css` defines all required Light/Dark tokens from `docs/design/tokens.json`.

### Out of Scope
- Theme toggle UI, `useTheme` hook, and flash-free `<head>` script (deferred to `P1-S2`).
- `Navbar`, `Footer`, `SectionTitle`, and mobile drawer (deferred to `P1-S3`).
- Portfolio content sections (`Hero`, `About`, `Skills`, `Projects`, `Journey`, `Contact`) and `src/data/` modules (deferred to `PHASE-2`).
- Any backend server, database, ORM, authentication, or API routes.

## 3. Functional Requirements
1. **Static Project Scaffold:**
   - `package.json` must define `"type": "module"` and scripts: `"dev": "vite"`, `"build": "vite build"`, `"preview": "vite preview"`, `"test": "vitest run"`.
   - `vite.config.js` must configure `@vitejs/plugin-react`, root-relative output (`base: '/'`), and Vitest with `environment: 'jsdom'`.
   - `index.html` must include UTF-8 charset, responsive viewport meta (`width=device-width, initial-scale=1.0`), `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`, and `<div id="root"></div>`.
   - `public/favicon.svg` must provide a clean minimalist vector icon representing the portfolio.
2. **Design Token Stylesheets (`src/styles/`):**
   - `variables.css` must define shared root tokens (`--font-sans`, `--font-mono`, `--space-1`..`--space-24`, `--radius-sm/md/lg/full`, `--container-max: 1120px`, `--ease-out`, `--duration-fast`, `--duration-theme`, `--duration-drawer`) and theme-specific tokens under `:root, [data-theme="dark"]` and `[data-theme="light"]` matching `docs/design/tokens.json`.
   - `global.css` must apply `box-sizing: border-box`, `overflow-x: clip`, base font/background/color using CSS variables (never hardcoded hex colors), accessible `:focus-visible` rings (`2px solid var(--accent-primary)`, `2px` offset), and `@media (prefers-reduced-motion: reduce)` overrides.
   - `responsive.css` must define mobile-first `.container` padding (`1.25rem` mobile -> `2rem` at `>=768px`) and `.section` vertical rhythm (`4.5rem` mobile -> `6.5rem` at `>=1024px`).
3. **Entrypoint & Baseline Test:**
   - `src/main.jsx` imports `variables.css`, `global.css`, `responsive.css` in order and renders `<App />` inside `<React.StrictMode>`.
   - Baseline Vitest test verifies `<App />` renders without errors and `variables.css` contains all Light and Dark token keys from `docs/design/tokens.json`.

## 4. Data & Interface Contracts
- **CSS Theme Attribute Contract:** Theme styles key off `document.documentElement.dataset.theme` (`"dark"` or `"light"`), defaulting to `"dark"` on `:root` until `P1-S2` adds dynamic detection.
- **Directory Contract:** Matches Project Context Section 5 (`public/`, `src/styles/`, `src/main.jsx`, `src/App.jsx`).

## 5. Edge Cases, Error Handling & Security
- **Static-Only Enforcement:** `package.json` must contain zero backend, database, ORM, or server dependencies (`express`, `prisma`, `pg`, `argon2`, `jsonwebtoken`, etc.).
- **No Horizontal Overflow:** `html, body` use `max-width: 100%; overflow-x: clip;` so fixed/wide elements cannot introduce horizontal scrollbars on narrow viewports (`375px`).
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables smooth scrolling and collapses transition durations to `0.01ms`.

## 6. Acceptance Criteria
- [ ] `npm install` completes cleanly and `package.json` contains no backend, database, or auth server dependencies.
- [ ] `src/styles/variables.css` defines all Light (`[data-theme="light"]`) and Dark (`[data-theme="dark"]`) color, typography, spacing, radius, and motion tokens matching `docs/design/tokens.json`.
- [ ] `src/styles/global.css` and `src/styles/responsive.css` implement base resets, `:focus-visible` outlines, `.container` / `.section` layout rules, and `prefers-reduced-motion` overrides without hardcoded component colors.
- [ ] `npm test` (`vitest run`) passes all baseline tests (App mount + token parity check).
- [ ] `npm run build` produces a clean root-relative static bundle in `dist/` with zero errors.

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
