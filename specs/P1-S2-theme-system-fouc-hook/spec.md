---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-14T11:17:41Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 62d57d83300c46b1f10717dc36b4d8be41917f443f43a1ac5ac81624c28dbf17
---

# Feature Specification: P1-S2 — Flash-Free Light/Dark Theme System & Toggle

## Overview
- **Spec ID:** `P1-S2`
- **Slug:** `theme-system-fouc-hook`
- **Phase:** `PHASE-1` — Core Foundation, Theme System & Layout Shell
- **Depends On:** `P1-S1` (`app-scaffold-css-tokens`)
- **Requirements:** Project Context Section 4.1 (Theme System); Design System Sections 3, 7, 8

## Objective
Implement a persistent, flash-free Light and Dark theme system that detects the visitor's system preference on first visit, prevents Flash of Unstyled Content (FOUC) before initial paint, persists explicit user choices in `localStorage`, respects `prefers-reduced-motion`, and exposes an accessible `ThemeToggle` button component with Lucide icons.

## Scope & Deliverables
1. **Blocking Theme Bootstrap Script (`index.html`):**
   - Inline `<script>` placed inside `<head>` before stylesheet/body rendering.
   - Safely reads `localStorage.getItem('theme')` (guarded with `try/catch` for restricted storage environments).
   - Accepts only `'dark'` or `'light'` from storage; otherwise falls back to `window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'`.
   - Sets `document.documentElement.dataset.theme` synchronously before first paint.
2. **Reusable Theme Hook (`src/hooks/useTheme.js`):**
   - Exports `useTheme()` returning `{ theme, isDark, toggleTheme, setTheme }`.
   - Initializes React state from `document.documentElement.dataset.theme` (with safe `localStorage` / `matchMedia` fallback if unset).
   - On `toggleTheme()` or `setTheme(nextTheme)`: updates React state, updates `document.documentElement.dataset.theme`, and persists the explicit choice to `localStorage.setItem('theme', nextTheme)` (guarded with `try/catch`).
   - Subscribes to `window.matchMedia('(prefers-color-scheme: dark)')` `change` events so OS-level theme changes update the active theme automatically when no explicit `localStorage` preference is stored, and cleans up the listener on unmount.
3. **Accessible Theme Toggle Component (`src/components/ThemeToggle.jsx` + CSS):**
   - Renders a semantic `<button type="button">` styled with CSS custom properties from `src/styles/variables.css` (zero hardcoded colors).
   - Displays crisp `lucide-react` icons (`Sun` when in dark mode to switch to light, `Moon` when in light mode to switch to dark).
   - Meets minimum `44px x 44px` touch target sizing, keyboard focus-visible styling, and smooth `200ms` transitions (disabled automatically under `@media (prefers-reduced-motion: reduce)` from `src/styles/global.css`).
   - Exposes accessible `aria-label` (e.g., `"Switch to light theme"` / `"Switch to dark theme"`) and `aria-pressed={theme === 'dark'}`.
4. **Unit & Component Tests (`src/test/theme.test.jsx`):**
   - Verifies theme initialization from `localStorage` and fallback to `matchMedia` when `localStorage` is empty.
   - Verifies `toggleTheme` updates `document.documentElement.dataset.theme` and `localStorage` immediately without a page reload.
   - Verifies OS `prefers-color-scheme` change updates theme only when no explicit `localStorage` preference exists.
   - Verifies `ThemeToggle` accessible attributes (`aria-label`, `aria-pressed`), icon rendering, and click interaction.

## Out of Scope
- Integrating `ThemeToggle` into the sticky `Navbar` (covered in `P1-S3`).
- Any backend persistence or user-account theme sync (must remain 100% static client-side).

## Acceptance Criteria
1. First visit with no `localStorage` value applies system `prefers-color-scheme` before first paint without flashing.
2. Toggling theme updates `document.documentElement.dataset.theme` and `localStorage` immediately without page reload.
3. `ThemeToggle` exposes accessible `aria-label` and `aria-pressed` attributes and meets `44x44px` minimum touch target sizing.
4. Unit tests verify theme initialization, `localStorage` persistence, `matchMedia` fallback/listener, and toggle behavior.

## Open Questions & Ambiguities
- None. All theme tokens, storage key (`'theme'`), and accessibility requirements are resolved in `project-context.md` and `design-system.md`.
