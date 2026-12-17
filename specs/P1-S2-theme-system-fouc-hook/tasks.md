# Tasks: P1-S2 — Flash-Free Light/Dark Theme System & Toggle

- [x] **T1:** Add blocking inline theme bootstrap script to `index.html` `<head>` before first paint.
- [x] **T2:** Implement `src/hooks/useTheme.js` with `localStorage` persistence, `matchMedia` fallback, live system-preference listener, and cleanup.
- [x] **T3:** Implement `src/components/ThemeToggle.jsx` using `lucide-react` icons (`Sun`, `Moon`), `44x44px` touch target styles in `src/styles/global.css`, and accessible `aria-label`/`aria-pressed` attributes.
- [x] **T4:** Wire `useTheme` and `ThemeToggle` into `src/App.jsx` shell for immediate end-to-end theme switching.
- [x] **T5:** Write unit and component tests in `src/test/theme.test.jsx` and run `atool verify P1-S2 --json`.
