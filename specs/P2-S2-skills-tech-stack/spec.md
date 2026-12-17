---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-14T12:00:27Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 62d57d83300c46b1f10717dc36b4d8be41917f443f43a1ac5ac81624c28dbf17
---

# Specification: P2-S2 — Tech Stack (Skills) Section & Data Module

## 1. Traceability
- **Roadmap Phase:** `PHASE-2` — Portfolio Content Sections & Client-Side Data Modules
- **Specification ID:** `P2-S2`
- **Depends On:** `P1-S3`
- **Project Context References:** Section 4.2 (Item 3: Tech Stack / Skills), Section 5 (Static Frontend Architecture), Section 7 (Non-Functional Requirements)
- **Design System References:** Sections 3, 4, 5, 6, 7, 8, 9 (Skills Grid, SectionTitle, Responsive Breakpoints, Light/Dark Tokens, Accessibility)

## 2. Objective & Scope
### In Scope
- Create `src/data/skills.js` containing the static data model for all six confirmed technology categories and their exact approved technologies from `project-context.md`.
- Create `src/sections/Skills.jsx` rendering the `#skills` section (`aria-labelledby="skills-heading"`) with `<SectionTitle />` and a responsive 1/2/3-column grid of category cards, Lucide category icons, and accessible skill badges.
- Wire `<Skills />` into `src/App.jsx`, replacing the `#skills` placeholder in `SHELL_SECTIONS` while preserving `#projects`, `#journey`, and `#contact` landmarks.
- Add modular CSS rules in `src/styles/global.css` and `src/styles/responsive.css` using centralized CSS variables only.
- Add Vitest + React Testing Library tests in `src/test/skills.test.jsx` verifying all 6 categories, all approved technologies, landmark/heading hierarchy, and data integrity.

### Out of Scope
- Any technologies outside the approved list in `project-context.md` Section 4.2 (Item 3).
- Interactive skill proficiency bars, self-assigned percentage scores, or animated skill meters (avoided as visual clutter / unverified metrics).
- Backend API calls or dynamic fetching of skills.
- Implementing `#projects`, `#journey`, or `#contact` (covered in `P2-S3`, `P2-S4`, `P3-S1`).

## 3. Functional Requirements
1. **Static Skills Data (`src/data/skills.js`):**
   - Export `SKILL_CATEGORIES` as an ordered array of 6 category objects matching `project-context.md` Section 4.2 (Item 3) verbatim:
     1. **Frontend:** `HTML5`, `CSS3`, `JavaScript`, `React`, `Responsive Web Design`
     2. **Backend:** `Node.js`, `Express.js`, `REST API Development`
     3. **Database:** `PostgreSQL`, `Prisma ORM`
     4. **Authentication and Security:** `JWT`, `Argon2`, `CORS`, `Authentication and Authorization`
     5. **Development Tools:** `Git`, `GitHub`, `VS Code`, `Postman`
     6. **Design:** `Figma`, `UI/UX Design`
   - Each category object includes: `id`, `title`, `iconKey` (mapped cleanly to a `lucide-react` icon), and `items` (non-empty array of technology names).
2. **Skills Section (`src/sections/Skills.jsx`):**
   - Render `<section id="skills" className="section" aria-labelledby="skills-heading">` inside `.container`.
   - Use `<SectionTitle id="skills-heading" eyebrow="02 / Tech Stack" title="Tech Stack" lead="Technologies and tools I use to design, build, and ship full-stack web applications." />`.
   - Render a responsive grid (`.skills-grid`) containing one `<article>` card (`.skill-card`) per category.
   - Each card displays:
     - A decorative Lucide icon (`aria-hidden="true"`, size 18–20px) paired with an `<h3>` category heading.
     - A semantic `<ul className="skill-list" aria-label={`${category.title} technologies`}>` rendering each technology as `<li className="skill-badge">`.
3. **Responsive Grid & Styling:**
   - Mobile (`< 768px`): 1-column grid (`grid-template-columns: 1fr`).
   - Tablet (`>= 768px`): 2-column grid (`grid-template-columns: repeat(2, minmax(0, 1fr))`).
   - Laptop/Desktop (`>= 1024px`): 3-column grid (`grid-template-columns: repeat(3, minmax(0, 1fr))`).
   - Card styling uses `--bg-elevated`, `1px solid var(--border-subtle)`, `--radius-lg`, `--shadow-sm` (where defined), and subtle hover border transition (`--border-strong`) that respects `prefers-reduced-motion`.
   - Zero hardcoded hex/rgb colors in JSX or CSS.
4. **App Integration (`src/App.jsx`):**
   - Render `<Skills />` directly after `<About />` and remove the `skills` entry from `SHELL_SECTIONS`.

## 4. Data & Interface Contracts
- `src/data/skills.js`:
  - `SKILL_CATEGORIES`: `Array<{ id: string, title: string, iconKey: 'layout' | 'server' | 'database' | 'shield' | 'wrench' | 'palette', items: string[] }>`
- `src/sections/Skills.jsx`:
  - Default export `Skills()`: renders `#skills` section from `SKILL_CATEGORIES`.

## 5. Edge Cases, Error Handling & Security
- **Empty/Missing Category Items:** Guard `category.items` rendering cleanly (e.g., `(category.items ?? []).length > 0`) so malformed data cannot crash the section.
- **No Unverified Technologies:** Only the 6 confirmed categories and their exact approved technologies are included.
- **Static & Accessible:** No `dangerouslySetInnerHTML`, no external requests, proper `<h2>` -> `<h3>` heading hierarchy, decorative icons marked `aria-hidden="true"`, WCAG AA contrast in both Light and Dark themes.

## 6. Acceptance Criteria
- [ ] `src/data/skills.js` exports `SKILL_CATEGORIES` with all 6 confirmed categories and their exact approved technologies from `project-context.md`
- [ ] `src/sections/Skills.jsx` renders `#skills` with `<SectionTitle />`, Lucide category icons (`aria-hidden="true"`), `<h3>` category titles, and semantic lists of skill badges
- [ ] `<Skills />` is integrated into `src/App.jsx` in `#skills` order while preserving `#projects`, `#journey`, and `#contact` landmarks
- [ ] `.skills-grid` adapts cleanly from 1 column (mobile) to 2 columns (`>= 768px`) and 3 columns (`>= 1024px`) using CSS variables only (zero hardcoded colors)
- [ ] `npm test` and `npm run build` pass with all new and existing tests green

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
