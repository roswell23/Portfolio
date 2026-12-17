# Implementation Plan: P1-S1 — Vite + React Scaffold & Design Token Stylesheets

## 1. Technical Approach
- Initialize a clean, static-only **React 18 + Vite** JavaScript project (`"type": "module"`) at the repository root (`c:\Users\roswe\Desktop\python\proj2\my-project`) with `lucide-react` as the sole UI icon library.
- Configure **Vitest** + **@testing-library/react** + **jsdom** inside `vite.config.js` as dev-only test tooling.
- Centralize all visual design tokens from `docs/design/tokens.json` and `docs/design/design-system.md` into `src/styles/variables.css`, keeping `:root, [data-theme="dark"]` as the default token set and `[data-theme="light"]` as the light override.
- Separate concerns across three ordered stylesheets imported in `src/main.jsx`:
  1. `src/styles/variables.css`: Semantic colors, typography stacks/scales, spacing scale (`--space-1`..`--space-24`), radii, shadows, container width, and motion timings.
  2. `src/styles/global.css`: Box-sizing reset, base typography, link/button defaults, accessible `:focus-visible` outline (`2px solid var(--accent-primary)`), `.skip-link`, `.sr-only`, and `@media (prefers-reduced-motion: reduce)`.
  3. `src/styles/responsive.css`: Mobile-first `.container` padding (`1.25rem` -> `2rem` at `768px`) and `.section` vertical rhythm (`4.5rem` -> `6.5rem` at `1024px`), plus responsive utility breakpoints (`640px`, `768px`, `1024px`, `1280px`).
- Keep `src/App.jsx` as a minimal semantic `<main>` shell so `P1-S2` and `P1-S3` can layer theme switching and navigation cleanly without rewrites.

## 2. Planned File Changes
### Create
- `package.json` — Project metadata, static React/Vite dependencies (`react`, `react-dom`, `lucide-react`), Vitest dev dependencies, and `dev`/`build`/`preview`/`test` scripts.
- `vite.config.js` — Vite React plugin, `base: '/'`, and Vitest `jsdom` configuration with setup file.
- `index.html` — HTML5 document shell with UTF-8, viewport meta, `/favicon.svg`, and `#root`.
- `public/favicon.svg` — Minimalist geometric `RC` / code-mark SVG favicon.
- `src/styles/variables.css` — Centralized CSS custom properties matching `docs/design/tokens.json`.
- `src/styles/global.css` — Base reset, typography, focus rings, `.skip-link`, and reduced-motion rules.
- `src/styles/responsive.css` — Mobile-first container/section spacing and breakpoint rules.
- `src/App.jsx` — Minimal static React shell (`<main id="main-content">`).
- `src/main.jsx` — React entrypoint importing `variables.css`, `global.css`, `responsive.css` in order.
- `src/test/setup.js` — Vitest + `@testing-library/jest-dom` setup.
- `src/test/scaffold.test.jsx` — Automated tests verifying `<App />` render, token parity with `docs/design/tokens.json`, and absence of backend packages in `package.json`.

### Modify
- None (`.gitignore` already exists or can be checked; will not touch unrelated SDD artifacts).

## 3. Data & Migration Plan
None — static frontend scaffold only; no database or data migration.

## 4. Verification & Test Strategy
- **AC1 (`npm install` & static-only deps):** Run `npm install` and assert via test (`scaffold.test.jsx`) that `package.json` has no `express`, `pg`, `prisma`, `argon2`, `jsonwebtoken`, or server frameworks.
- **AC2 (Token parity with `docs/design/tokens.json`):** `scaffold.test.jsx` parses `docs/design/tokens.json` and `src/styles/variables.css` and asserts every Dark and Light color, font, spacing, radius, and motion token value is present and exact.
- **AC3 (Base & responsive CSS):** Inspect `global.css` and `responsive.css` for `:focus-visible`, `overflow-x: clip`, `@media (prefers-reduced-motion: reduce)`, and zero hardcoded hex colors outside `variables.css`.
- **AC4 & AC5 (`npm test` & `npm run build`):** Run `npm test` (Vitest) and `npm run build` (Vite) and confirm exit code `0` with `dist/` generated.
