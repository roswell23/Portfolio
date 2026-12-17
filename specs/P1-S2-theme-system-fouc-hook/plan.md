# Implementation Plan: P1-S2 — Flash-Free Light/Dark Theme System & Toggle

## Technical Approach
1. **FOUC-Free Inline Bootstrap (`index.html`):**
   - Insert a small, synchronous inline `<script>` inside `<head>` before any body rendering.
   - Read `localStorage.getItem('theme')` inside `try/catch`; if `'dark'` or `'light'`, use it. Otherwise evaluate `window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'`.
   - Assign `document.documentElement.dataset.theme = theme` and `document.documentElement.style.colorScheme = theme` so native form controls/scrollbars match immediately.

2. **Theme State & Persistence Hook (`src/hooks/useTheme.js`):**
   - Constants: `THEME_STORAGE_KEY = 'theme'`, `DARK = 'dark'`, `LIGHT = 'light'`, `MEDIA_QUERY = '(prefers-color-scheme: dark)'`.
   - Helper `getStoredTheme()` (safe `localStorage` read validating `'dark' | 'light'`), `getSystemTheme()` (safe `matchMedia` check), and `resolveInitialTheme()` (`document.documentElement.dataset.theme` -> `getStoredTheme()` -> `getSystemTheme()`).
   - `useTheme()` initializes `theme` via `resolveInitialTheme()`, syncs `document.documentElement.dataset.theme` and `colorScheme` on change, exposes `setTheme(next)` and `toggleTheme()` (which persist to `localStorage`), and subscribes to `matchMedia` `change` events (updating `theme` only when `getStoredTheme()` is `null`, with proper cleanup on unmount).

3. **Accessible ThemeToggle Component (`src/components/ThemeToggle.jsx` + `src/styles/global.css`):**
   - Accepts `{ theme, onToggle, className = '' }`.
   - Renders `<button type="button" className="theme-toggle ...">` with `aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}` and `aria-pressed={isDark}`.
   - Uses `Sun` and `Moon` from `lucide-react` (`size={18}`, `aria-hidden="true"`).
   - Styled in `src/styles/global.css` using CSS variables (`--bg-elevated`, `--bg-subtle`, `--border-subtle`, `--border-strong`, `--text-primary`), `min-width: 44px; min-height: 44px`, and `var(--transition-theme)` (automatically neutralized by `@media (prefers-reduced-motion: reduce)`).

4. **Temporary Shell Integration (`src/App.jsx`):**
   - Call `useTheme()` in `App.jsx` and render `<ThemeToggle theme={theme} onToggle={toggleTheme} />` in the shell so theme switching works end-to-end before `Navbar` is built in `P1-S3`.

5. **Verification (`src/test/theme.test.jsx`):**
   - Unit tests for `useTheme` (stored preference, `matchMedia` fallback, `toggleTheme` DOM + `localStorage` updates, `matchMedia` live change listener with/without stored override).
   - Component tests for `ThemeToggle` (`aria-label`, `aria-pressed`, icon toggle, click handler).
   - Run `atool verify P1-S2 --json` (`npm test` + `npm run build`).
