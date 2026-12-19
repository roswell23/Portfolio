---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-19T11:52:34Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
  database: 0f90f42765356e5fb6107aa2910e07d2de7d04c208846a784cce57c53d2983d0
  design: 7ddc483417829cd56a29de0fdb3c028f1059052d5a8cb9e4fecdb41973a0cfe1
---

# Feature Specification (Fast-Track): FEAT-006 — Favicon RC Hexagon Preloader

## 1. Traceability & Context Impact Summary
- **Feature ID:** `FEAT-006` (`kind: feature`, Track: `Fast-Track`)
- **Roadmap Phase:** `FEATURES`
- **Depends On:** None
- **Project Context Delta:** None
- **Database Delta:** None (pure client-side UI component)
- **Design System Delta:** None (uses existing `--bg-primary`, `--accent-primary`, `--accent-muted`, `--accent-text`, and `--font-mono` CSS custom properties — no raw palette literals in stylesheets, per `FIX-006`)

## 2. Verbatim Raw Request
> okey lang ba na maglagay ako ng loader dito
> yes preloader para spinner na nasa favicon

## 3. Sanitized Scope & Functional Requirements
### In Scope
- Add a lightweight, theme-aware preloader overlay (`client/src/components/Preloader.jsx` + scoped CSS rules) using an inline SVG based on the existing [favicon.svg](file:///c:/Users/roswe/Documents/GitHub/Portfolio/client/public/favicon.svg) hexagon polygon and `RC` monospace mark.
- Animate the hexagon outline as a subtle spinner/loader while keeping the `RC` mark legible and crisp on both dark (`[data-theme="dark"]`) and light (`[data-theme="light"]`) themes.
- Respect `prefers-reduced-motion: reduce` so users who prefer reduced motion do not experience forced spinning animations.
- Smoothly fade out and unmount/hide the preloader once dismissed so it does not block keyboard navigation, pointer interactions, or screen readers on `#main-content`.
- Add unit tests verifying render, dismissal timing/lifecycle, theme/accessibility attributes, and reduced-motion behavior.

### Out of Scope
- Backend/API changes or Supabase contact form changes (`Contact.jsx` already tracks `isSubmitting`).
- Modifying `client/public/favicon.svg` itself or browser tab favicon animation.
- Artificial multi-second blocking delays that degrade Core Web Vitals (LCP) or repeat annoyingly on every navigation.

### Requirements (Functional, Data & UI)
1. **Visual Identity:** Render the inline hexagon polygon (`points="16,2 28,9 28,23 16,30 4,23 4,9"`) and static `RC` monogram matching `client/public/favicon.svg`, with **no visible label or text underneath** (icon only). Style exclusively with existing CSS custom properties (`var(--bg-primary)`, `var(--accent-primary)`, `var(--accent-text)`, `var(--accent-muted)`, `var(--font-mono)`, `var(--duration-card)`, `var(--ease-out)`).
2. **Animation:** Animate the hexagon outline stroke drawing/tracing smoothly around the static `RC` mark (`stroke-dasharray` / `stroke-dashoffset` CSS keyframes).
3. **Trigger & Duration:** Show for a fixed `1000ms` (`1s`) duration on initial mount, followed by a quick `300ms` fade-out transition (`var(--duration-card)`).
4. **Session Frequency:** Play **once per browser session** using `sessionStorage` (e.g., key `portfolio_preloader_seen = '1'`). Wrap `sessionStorage` reads/writes in `try/catch` so restricted/private browsers degrade gracefully without throwing errors.
5. **Theme Awareness:** Background canvas and accent colors MUST automatically adapt to `[data-theme="dark"]` and `[data-theme="light"]` without hard-coded hex literals in stylesheets (per `FIX-006`).
6. **Accessibility & Reduced Motion:** Provide `role="status"` and `aria-label="Loading"` while visible, avoid trapping focus permanently, and honor `@media (prefers-reduced-motion: reduce)` by disabling the stroke-trace animation and dismissing immediately (or without forced animation delay).
7. **Clean Removal:** After the fade-out transition finishes, unmount the preloader component from the DOM so `#main-content` and the skip link remain fully interactive.

## 4. Concise Implementation Plan & Tasks
- [x] Task 1 — Create `client/src/components/Preloader.jsx` with inline `RC` hexagon SVG stroke-trace spinner, `sessionStorage` once-per-session check (`try/catch`), `1000ms` active timer + `300ms` fade-out unmount lifecycle, reduced-motion handling, and `role="status"` / `aria-label="Loading"`.
- [x] Task 2 — Add token-only preloader styles (hexagon stroke-trace `@keyframes`, fade-out transition, and `@media (prefers-reduced-motion: reduce)` rules) in `client/src/styles/global.css`.
- [x] Task 3 — Wire `<Preloader />` into `client/src/App.jsx` so it renders on initial mount without disrupting layout, theme FOUC prevention, or skip link behavior.
- [x] Task 4 — Add Vitest + Testing Library unit tests in `client/src/test/Preloader.test.jsx` covering initial render, `1000ms` + fade-out unmount, `sessionStorage` skip on repeat mount, storage-error graceful fallback, and `prefers-reduced-motion` behavior.

## 5. Acceptance Criteria
- [ ] Preloader renders on first load per session with the `RC` hexagon mark matching `client/public/favicon.svg` (icon only, no text underneath).
- [ ] Hexagon outline smoothly draws/traces around the static `RC` mark.
- [ ] Displays for `1000ms` then fades out (`300ms`) and unmounts from the DOM, leaving `#main-content` and keyboard focus unaffected.
- [ ] Sets `sessionStorage` flag so subsequent mounts/refreshes in the same browser session skip the preloader immediately.
- [ ] Styles use only existing CSS custom properties from `variables.css` (zero new raw hex color literals in stylesheets) and adapt cleanly to both Dark and Light themes.
- [ ] `@media (prefers-reduced-motion: reduce)` disables the spinning/tracing animation and skips forced delay.
- [ ] Automated tests (`npm test`) and production build (`npm run build`) pass cleanly.

## 6. Open Questions & Ambiguities
None — all ambiguities resolved.
