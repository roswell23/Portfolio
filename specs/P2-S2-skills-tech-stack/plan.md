# Implementation Plan: P2-S2 — Tech Stack (Skills) Section & Data Module

## 1. Technical Approach
- **Static Data Module (`src/data/skills.js`):** Define `SKILL_CATEGORIES` as a pure static ES module exporting the 6 confirmed categories (`Frontend`, `Backend`, `Database`, `Authentication and Security`, `Development Tools`, `Design`) and their exact approved technologies from `docs/context/project-context.md`.
- **Section Component (`src/sections/Skills.jsx`):** Reuse `<SectionTitle />` for consistent eyebrow (`02 / Tech Stack`), `<h2>` (`id="skills-heading"`), and lead copy. Map `category.iconKey` via a lookup table (`CATEGORY_ICONS`) to `lucide-react` icons (`Layout`, `Server`, `Database`, `ShieldCheck`, `Wrench`, `Palette`) rendered with `aria-hidden="true"`. Render each category inside an `<article className="skill-card">` with `<h3>` title and `<ul className="skill-list">` of `<li className="skill-badge">` items.
- **Styling (`src/styles/global.css`, `src/styles/responsive.css`):** Follow `docs/design/design-system.md` tokens (`--bg-elevated`, `--bg-subtle`, `--border-subtle`, `--border-strong`, `--text-primary`, `--text-secondary`, `--radius-lg`, `--radius-sm`, `--space-*`) with zero hardcoded colors. Mobile-first 1-column grid, expanding to 2 columns at `>= 768px` and 3 columns at `>= 1024px`.
- **App Integration (`src/App.jsx`):** Replace the `skills` placeholder in `SHELL_SECTIONS` with `<Skills />` directly after `<About />`.

## 2. Planned File Changes
### Create
- `src/data/skills.js` — Static data module exporting `SKILL_CATEGORIES`
- `src/sections/Skills.jsx` — Responsive `#skills` section component
- `src/test/skills.test.jsx` — Vitest + React Testing Library tests for `P2-S2`

### Modify
- `src/App.jsx` — Render `<Skills />` and remove `skills` from `SHELL_SECTIONS`
- `src/styles/global.css` — Add `.skills-grid`, `.skill-card`, `.skill-card-header`, `.skill-card-icon`, `.skill-list`, and `.skill-badge` rules using CSS variables
- `src/styles/responsive.css` — Add 2-column (`>= 768px`) and 3-column (`>= 1024px`) `.skills-grid` breakpoint rules

## 3. Data & Migration Plan
None — static frontend JavaScript data module only.

## 4. Verification & Test Strategy
- **AC 1 (`SKILL_CATEGORIES` exact data):** Unit test verifies 6 categories and exact approved technology lists matching `project-context.md`.
- **AC 2 (`Skills` section DOM & accessibility):** Component test verifies `#skills` landmark, `aria-labelledby="skills-heading"`, `<h2>` -> `<h3>` hierarchy, decorative Lucide icons (`aria-hidden="true"`), and all rendered skill badges.
- **AC 3 (`App.jsx` integration):** App smoke test verifies `#skills` renders real content alongside `#hero`, `#about`, `#projects`, `#journey`, `#contact` landmarks.
- **AC 4 & 5 (Responsive CSS & Build):** Run `atool verify P2-S2 --json` (`npm test` + `npm run build`) and confirm all tests and Vite production build succeed.
