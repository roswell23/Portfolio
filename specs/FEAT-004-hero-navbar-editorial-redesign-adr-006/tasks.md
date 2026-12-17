---
artifact: tasks
status: draft
version: 1
updated_at: '2026-12-15T04:04:00Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 12423989420ec0116b02685e9999237576777e011219ffd7de7fae747c7d67e4
  spec: 749b5252d88d92b2495e9b78f3fff29a20948bd6b7cb8499e59e64fc2fe35bd2
---

# Task Checklist: FEAT-004 — Hero & Navbar Editorial Redesign (ADR-006)

- [ ] **T-1:** Add `ADR-006` semantic tokens (`--hero-name-glow`, `--hero-portrait-glow`, `--availability-bg`, `--availability-border`) to `src/styles/variables.css` for dark and light themes.
- [ ] **T-2:** Update `src/styles/global.css` and `src/styles/responsive.css` with `ADR-006` Navbar (brand divider, icon nav links, active underline, `Download CV` pill) and Hero (2-column split, availability pill, glowing name + blinking cursor keyframes, CTAs, 3-column stats bar, portrait stage + fallback, `prefers-reduced-motion`).
- [ ] **T-3:** Refactor `src/components/Navbar.jsx` with geometric `RC` monogram, `Roswell Cruz` / `Full-Stack Developer` + vertical divider, Lucide icon nav links (`Home`, `About`, `Skills`, `Projects`, `Partners`, `Journey`), `Download CV` pill (`Download` icon), `Contact` link, `ThemeToggle`, and mobile drawer.
- [ ] **T-4:** Refactor `src/sections/Hero.jsx` with `ADR-006` Left Column (availability pill, `Hi, I'm` + `Roswell Cruz` + blinking `|`, subheadline/bio, `View My Projects` + `Contact Me`, 3-column stats bar) and Right Column (`/roswell-portrait.png` stage + golden backlight + architectural grid + top accent bar + bottom fade + `onError` fallback).
- [ ] **T-5:** Update `src/test/navigation.test.jsx` and `src/test/hero-about.test.jsx` for `ADR-006` Navbar & Hero assertions and portrait fallback test.
- [ ] **T-6:** Run `npm test` and `npm run build` to verify all tests pass and production build succeeds.
