---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-14T12:59:39Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 27e3a40b355c7b64fb8ae4e00f9548669894ef0bdb98f3b5bb53016888f99406
---

# Specification: FEAT-001 — Web-Dev Native UI/UX Redesign (ADR-003)

## 1. Traceability
- **Roadmap Phase:** `FEATURES` — Day-2 Features & Enhancements
- **Specification ID:** `FEAT-001`
- **Depends On:** `P1-S1`, `P1-S2`, `P1-S3`, `P2-S1`, `P2-S2`, `P2-S3`, `P2-S4`, `P3-S1`
- **Project Context References:** Sections 4.1, 4.2, 4.3, 5, 7
- **Design System References:** `docs/design/design-system.md` (`v3`, `27e3a40b`), `docs/design/tokens.json`, `ADR-003`

### Verbatim Raw Request
> Implement ADR-003 web-dev native UI/UX redesign

### Context Impact Summary
- **Design System (`v3`):** Adds `--glass-bg`, `--spotlight-color`, `--dot-grid-color`, `--status-success-muted`, `rgba(255, 255, 255, 0.1)` dark borders, and section-by-section UI/UX patterns.
- **Affected Files:** `src/styles/variables.css`, `src/styles/global.css`, `src/styles/responsive.css`, `src/components/Navbar.jsx`, `src/sections/Hero.jsx`, `src/sections/About.jsx`, `src/sections/Skills.jsx`, `src/data/projects.js`, `src/components/ProjectCard.jsx`, `src/sections/Projects.jsx`, `src/sections/Journey.jsx`, `src/sections/Contact.jsx`, and existing Vitest suites.

## 2. Objective & Scope
### In Scope
- Update `src/styles/variables.css` and `src/styles/global.css` / `responsive.css` with all `v3` tokens (`--glass-bg`, `--spotlight-color`, `--dot-grid-color`, `--status-success-muted`, dark hairline borders), radial spotlight hover effects, and `1.5px` stroke tinted icon containers.
- **Navbar (`src/components/Navbar.jsx`):** Add glassmorphism backdrop (`backdrop-filter: blur(12px)`), scroll-spy active section highlighting (`#about`, `#skills`, `#projects`, `#journey`, `#contact`), and compact primary CTA button (`Get in Touch` -> `#contact`) next to `ThemeToggle`.
- **Hero (`src/sections/Hero.jsx`):** Add faint dot-grid backdrop, pulsing green status pill (`Available for Full-Stack Roles`), arrow-nudging **View Projects** primary CTA + **Get in Touch** secondary outline CTA, and interactive monospace Featured Technologies badges.
- **01 / About (`src/sections/About.jsx`):** Upgrade to asymmetric Bento grid (`7/5` and `5/7` column split on `>= 768px`), tinted icon containers, spotlight hover, and monospace corner metadata tags (`01.1 // BACKGROUND`, etc.).
- **02 / Tech Stack (`src/sections/Skills.jsx`):** Group categories cleanly into **Core Stack** (Frontend, Backend, Database, Authentication and Security) and **Tooling & Design** (Development Tools, Design) panels.
- **03 / Projects (`src/data/projects.js`, `src/components/ProjectCard.jsx`, `src/sections/Projects.jsx`):** Add item counts and smooth active-pill transitions to filter tabs (`All Projects (2)`, `Frontend (1)`, `Full-Stack (1)`, `Backend (0)`), realistic engineering highlight tags (`architectureTags`), and dual-action CTAs (**Live Demo** primary + **Source Code** secondary, with safe `href="#"` fallback when `null`).
- **04 / Journey (`src/sections/Journey.jsx`):** Render vertical timeline spine connecting numbered step nodes (`01` through `04`).
- **05 / Contact (`src/sections/Contact.jsx`):** Replace raw developer placeholder copy with an actionable Contact Card featuring **Send an Email** primary CTA, **Copy Email** button with `"Copied!"` state feedback, and **GitHub** / **LinkedIn** icon buttons (with safe `href="#"` fallback when `socialLinks.js` entries are `null`).

### Out of Scope
- Modifying section IDs (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`), adding a backend, or inventing personal email addresses, URLs, or employment history.

## 3. Functional Requirements
1. **CSS Tokens & Surfaces:** Update `src/styles/variables.css` to match `docs/design/tokens.json` (`v3`). Keep zero hardcoded hex/rgb colors outside `variables.css`. Respect `prefers-reduced-motion` on all transitions, pulsing indicators, spotlight effects, and arrow nudges.
2. **Navbar Scroll-Spy & CTA:** Track active section via `IntersectionObserver` (with graceful fallback when unavailable in jsdom) and apply `aria-current="location"` / `.is-active` to the matching nav link. Render a compact `Get in Touch` CTA linking to `#contact`.
3. **Hero Status Pill & Dot-Grid:** Render status pill with pulsing dot (`aria-hidden="true"`) and text `Available for Full-Stack Roles`, dot-grid background layer (`aria-hidden="true"`), right-arrow micro-interaction on `View Projects`, and monospace stack pills.
4. **About Bento Grid:** Render 4 cards in `.about-bento` with asymmetric desktop spans (7/5, 5/7) and monospace corner index tags.
5. **Tech Stack Matrix:** Render two visually separated groups (`Core Stack` and `Tooling & Design`) while preserving all 6 categories and exact approved technologies.
6. **Projects Counts & Dual CTAs:** Display counts in each filter button (`${category} (${count})`). Replace generic `"Verified Concept"` badge with engineering highlight tags (e.g., `JWT + Argon2 Auth`, `REST API`, `PostgreSQL` on `TodoFlow`; `React`, `Responsive UI` on `Kapeniulit`) and dual **Live Demo** / **Source Code** CTAs (`href={url || '#'}`).
7. **Journey Numbered Spine:** Render step nodes `01`–`04` along a continuous vertical spine.
8. **Contact Actionable Card:** Render **Send an Email** (`mailto:` when verified, `href="#"` fallback when `null`), **Copy Email** button (copies verified email via `navigator.clipboard.writeText` and shows `"Copied!"` feedback; safely handles `null` without fabricating a fake email), and **GitHub** / **LinkedIn** icon buttons (`href={url || '#'}`).

## 4. Data & Interface Contracts
- `src/data/projects.js`: Optional `highlights: string[]` on project entries for engineering highlight tags.
- `src/sections/Contact.jsx`: `Contact({ email = CONTACT_EMAIL, socialLinks = SOCIAL_LINKS })`.

## 5. Edge Cases, Error Handling & Security
- `IntersectionObserver` & `navigator.clipboard` are guarded (`typeof IntersectionObserver !== 'undefined'`, `navigator?.clipboard?.writeText`) so jsdom tests and older browsers never throw.
- Verified external links still include `target="_blank" rel="noopener noreferrer"`; fallback `href="#"` links do not open blank tabs.

## 6. Acceptance Criteria
- [ ] `src/styles/variables.css`, `global.css`, and `responsive.css` implement all `v3` tokens and layouts with zero hardcoded colors outside `variables.css`
- [ ] Navbar includes glassmorphism styling, scroll-spy active state, and `Get in Touch` CTA
- [ ] Hero displays dot-grid, pulsing `Available for Full-Stack Roles` status pill, arrow-nudging `View Projects` CTA, and monospace stack badges
- [ ] About uses asymmetric 7/5 & 5/7 Bento grid with corner metadata tags; Skills separates `Core Stack` and `Tooling & Design`
- [ ] Projects filter tabs show item counts and cards show engineering highlight tags + dual `Live Demo` / `Source Code` CTAs
- [ ] Journey renders numbered `01`–`04` step nodes on a vertical spine
- [ ] Contact renders `Send an Email`, `Copy Email` with `"Copied!"` feedback, and `GitHub` / `LinkedIn` buttons with zero raw developer placeholder text
- [ ] `npm test` and `npm run build` pass with zero errors

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
