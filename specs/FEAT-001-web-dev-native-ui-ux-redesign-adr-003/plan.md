# Implementation Plan: FEAT-001 — Web-Dev Native UI/UX Redesign (ADR-003)

## 1. Technical Approach
- **Design Tokens (`src/styles/variables.css`):** Add `--glass-bg`, `--spotlight-color`, `--dot-grid-color`, `--status-success-muted`, and update dark-theme `--border-subtle` / `--border-strong` to `rgba(255, 255, 255, 0.1)` / `rgba(255, 255, 255, 0.18)` matching `docs/design/tokens.json` (`v3`).
- **Navbar (`src/components/Navbar.jsx`):** Add `IntersectionObserver` scroll-spy tracking (`activeSection` state) with graceful fallback when `IntersectionObserver` is absent in tests, `backdrop-filter: blur(12px)` glassmorphism header, `aria-current="location"` on active nav links, and compact `Get in Touch` CTA button (`#contact`) beside `ThemeToggle`.
- **Hero (`src/sections/Hero.jsx`):** Add `.hero-dot-grid` (`aria-hidden="true"`), `.hero-status-pill` with pulsing green dot (`Available for Full-Stack Roles`), arrow-nudging **View Projects** CTA + **Get in Touch** secondary outline CTA, and interactive monospace stack pills.
- **About Bento Grid (`src/sections/About.jsx`):** Convert to `.about-bento` 12-column desktop Bento grid (`7/5` and `5/7` spans on `>= 768px`), monospace corner metadata tags (`01.1 // BACKGROUND`, etc.), `1.5px`-stroke tinted icon containers, and radial spotlight hover.
- **Tech Stack Matrix (`src/sections/Skills.jsx`):** Group categories into **Core Stack** (`Frontend`, `Backend`, `Database`, `Authentication and Security`) and **Tooling & Design** (`Development Tools`, `Design`) panels while preserving all 6 categories and exact approved technologies.
- **Projects (`src/data/projects.js`, `src/components/ProjectCard.jsx`, `src/sections/Projects.jsx`):** Add per-category item counts (`All Projects (2)`, etc.) in filter tabs, engineering highlight tags (`highlights`), and dual **Live Demo** (primary) + **Source Code** (secondary) CTAs (`href={url || '#'}`) on every card.
- **Journey (`src/sections/Journey.jsx`):** Render numbered step nodes (`01`–`04`) connected by a vertical timeline spine.
- **Contact (`src/sections/Contact.jsx`):** Replace raw developer placeholder copy with an actionable Contact Card featuring **Send an Email** CTA (`mailto:` or `#`), **Copy Email** button with `"Copied!"` state feedback, and **GitHub** / **LinkedIn** icon buttons (`href={url || '#'}`).
- **Tests:** Update affected test assertions (`projects.test.jsx`, `journey-contact.test.jsx`, `navigation.test.jsx`, `hero-about.test.jsx`, `skills.test.jsx`) and verify zero hardcoded colors outside `variables.css` via `seo-a11y-build.test.jsx`.

## 2. Planned File Changes
### Modify
- `src/styles/variables.css` — Add `v3` tokens
- `src/styles/global.css` — Glassmorphism navbar, scroll-spy active link, dot-grid Hero, Bento About, Skills matrix, Projects counts/dual CTAs, numbered Journey spine, actionable Contact Card, reduced-motion overrides
- `src/styles/responsive.css` — Asymmetric Bento grid (`>= 768px`), responsive Navbar CTA & Skills matrix adjustments
- `src/components/Navbar.jsx` — Scroll-spy active highlighting & `Get in Touch` CTA
- `src/sections/Hero.jsx` — Dot-grid layer, pulsing status pill, arrow micro-interaction, monospace pills
- `src/sections/About.jsx` — Bento grid cards with corner metadata tags
- `src/sections/Skills.jsx` — `Core Stack` and `Tooling & Design` matrix grouping
- `src/data/projects.js`, `src/components/ProjectCard.jsx`, `src/sections/Projects.jsx` — Highlight tags, filter counts, dual CTAs
- `src/sections/Journey.jsx` — Numbered `01`–`04` step nodes
- `src/sections/Contact.jsx` — Actionable Contact Card (`Send an Email`, `Copy Email` + `"Copied!"` feedback, `GitHub` / `LinkedIn` buttons)
- `src/test/*.test.jsx` — Update/add assertions covering all `FEAT-001` acceptance criteria

## 3. Data & Migration Plan
None — static frontend components and local JS data only.

## 4. Verification & Test Strategy
- Update and run all 8 Vitest suites (`npm test`) and Vite production build (`npm run build`) via `atool verify FEAT-001 --json`.
- Confirm zero hardcoded hex/rgb colors outside `src/styles/variables.css`.
