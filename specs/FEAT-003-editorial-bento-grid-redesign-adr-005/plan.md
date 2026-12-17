# Implementation Plan: FEAT-003 — Editorial Bento-Grid Redesign (ADR-005)

## 1. Technical Approach
Implement `ADR-005` (`docs/design/design-system.md` v7 & `docs/design/tokens.json`) using modular CSS3 + React 18 + Vite 6:
- **Editorial Bento Tokens & Surfaces (`src/styles/variables.css`, `global.css`, `responsive.css`):**
  - Dark theme: `#0A0A0A` canvas, `#111111` rounded bento containers (`16px` radius), `#0D0D0D` uniform `48px` skill chips, `#222222` / `#1F1F1F` hairline borders, `#FACC15` / `#EAB308` focal accents. Light theme preserved with `#FAFAFA` / `#FFFFFF` / `#F4F4F5` surfaces, `#E4E4E7` borders, `#0A0A0A` text, `#FACC15` CTAs, and WCAG AA `#A16207` inline accent text.
  - Bracketed monospace eyebrows (`[ 01 // ABOUT ]`..`[ 06 // CONTACT ]`).
- **Minimalist Header (`src/components/Navbar.jsx`):** Render `RC // ROSWELL CRUZ` on the left, centered nav links (`About`, `Skills`, `Projects`, `Partners`, `Journey`), `ThemeToggle`, and `#FACC15` `CONTACT ME` pill CTA on the right.
- **12-Column Editorial Bento Hero (`src/sections/Hero.jsx`):**
  - Replace the diagonal split-screen with a 12-column asymmetric Bento grid (`hero-bento`):
    - **Main Bio Tile (`hero-bio-tile`, 8-col on `>= 1024px`):** Pulsing yellow `Available for Roles` pill, editorial greeting (`"Building clean, full-stack web experiences."` + `Roswell Cruz — Full-Stack Developer / UI Engineer`), `View Selected Work` (`ArrowUpRight`), and `Copy Email` (`Copy`/`Check`).
    - **Portrait / Visual Tile (`hero-portrait-tile`, 4-col on `>= 1024px`):** Framed portrait card with subtle yellow corner crosshairs (`+`), live local time + `General Trias, PH` location badge, and stacked social icon buttons (`Github`, `Linkedin`, `Mail`).
    - **Core Stack Strip (`hero-stack-strip`, 12-col):** Full-width horizontal strip displaying `React`, `JavaScript`, `Node.js`, `Express.js`, `PostgreSQL`, `Prisma ORM` with monochrome-to-yellow SVG icons from `TechLogos.jsx`.
- **Uniform Tech Stack Bento Matrix (`src/components/TechLogos.jsx`, `src/sections/Skills.jsx`):**
  - Provide crisp inline SVG brand logos for all 14 technologies (`HTML5`, `CSS3`, `JavaScript`, `React`, `Node.js`, `Express.js`, `PostgreSQL`, `Prisma ORM`, `JWT`, `Git`, `GitHub`, `VS Code`, `Postman`, `Figma`) and Lucide icons for conceptual items (`MonitorSmartphone`, `Webhook`, `KeyRound`, `GlobeLock`, `PenTool`).
  - Render fixed `48px` single-line chips (`skill-chip-uniform`) with `#FACC15` hover illumination and `translateX(4px)` shift.
- **Selected Projects (`src/sections/Projects.jsx`, `src/components/ProjectCard.jsx`):**
  - Pass 1-based editorial index (`01`, `02`) to `ProjectCard`, render interactive preview mockup frame on hover, and `Live Demo` (`ExternalLink`) + `Source Code` (`Github`) buttons.
- **Partners (`src/sections/Partners.jsx`):**
  - Render `[ 04 // NETWORK ]`, 4 dashed `Partner 01`–`04` slots (`Building2`, `Globe`, `Shield`, `Rocket`), yellow-tinted `COMING SOON` pills, and editorial CTA banner scrolling to `#contact`.

## 2. Planned File Changes
### Modify
- `src/styles/variables.css`, `src/styles/global.css`, `src/styles/responsive.css`
- `src/components/Navbar.jsx`, `src/components/TechLogos.jsx`, `src/components/ProjectCard.jsx`
- `src/sections/Hero.jsx`, `src/sections/About.jsx`, `src/sections/Skills.jsx`, `src/sections/Projects.jsx`, `src/sections/Partners.jsx`, `src/sections/Journey.jsx`, `src/sections/Contact.jsx`
- `src/test/navigation.test.jsx`, `src/test/hero-about.test.jsx`, `src/test/skills.test.jsx`, `src/test/projects.test.jsx`, `src/test/partners.test.jsx`

## 3. Data & Migration Plan
None — static frontend only.

## 4. Verification & Test Strategy
- Update/add unit and integration tests for `Navbar`, `Hero` (12-col Bento + `General Trias, PH` + `View Selected Work`), `Skills` (all 14 SVG logos + 5 Lucide conceptual icons), `ProjectCard` (index `01`, `02` + preview frame), and `Partners` (`Partner 01`–`04`, `COMING SOON`), then run `atool verify FEAT-003 --json` (`npm test` + `npm run build`).
