---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-14T17:57:46Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 0968e3869e38679993349b22c4cf29a13f485d16f019a5db42bb7d0a3e3db9a8
---

# Specification: FEAT-003 — Editorial Bento-Grid Redesign (ADR-005)

## 1. Traceability
- **Roadmap Phase:** `FEATURES`
- **Specification ID:** `FEAT-003`
- **Depends On:** `FEAT-002` (and approved `docs/design/design-system.md` v7 / `ADR-005`)
- **Project Context References:** Sections 4.1 (Theme System), 4.2 (Website Sections & Navigation), 5 (Technology Stack & Architectural Constraints), 7 (Non-Functional Requirements)

## 2. Verbatim Raw Request
> `/agentic-feature Implement ADR-005 Editorial Bento-Grid Redesign`
> (Implementing approved `docs/design/design-system.md` v7 / `ADR-005`.)

## 3. Context Impact Summary
- **Project Context (`docs/context/project-context.md` v2):** Preserves static React + Vite architecture, flash-free Light/Dark theme toggle (`localStorage` + `prefers-color-scheme`), all section IDs (`#hero`, `#about`, `#skills`, `#projects`, `#partners`, `#journey`, `#contact`), all 6 skill categories, `TodoFlow` and `Kapeniulit` projects, and owner-verified content rules.
- **Design System (`docs/design/design-system.md` v7 & `docs/design/tokens.json`):** Refines the Black (`#0A0A0A`) & Yellow (`#FACC15`) theme into an editorial bento-grid & minimalist brutalist architecture (`#111111` rounded bento containers, `#222222` architectural grid dividers, `#0D0D0D` / `#1F1F1F` uniform `48px` skill chips, bracketed monospace eyebrows `[ 01 // ABOUT ]`..`[ 06 // CONTACT ]`).
- **Affected Files:**
  - Stylesheets: `src/styles/variables.css`, `src/styles/global.css`, `src/styles/responsive.css`
  - Components: `src/components/Navbar.jsx`, `src/components/TechLogos.jsx`, `src/components/ProjectCard.jsx`
  - Sections: `src/sections/Hero.jsx`, `src/sections/About.jsx`, `src/sections/Skills.jsx`, `src/sections/Projects.jsx`, `src/sections/Partners.jsx`, `src/sections/Journey.jsx`, `src/sections/Contact.jsx`
  - Tests: `src/test/*.test.jsx`

## 4. Objective & Scope
### In Scope
1. **Tokens & Editorial Bento Surface System (`variables.css`, `global.css`, `responsive.css`):**
   - Apply Dark theme `#0A0A0A` canvas, `#111111` bento containers (`16px` radius), `#0D0D0D` uniform skill chips, `#222222` / `#1F1F1F` hairline borders, `#FACC15` / `#EAB308` focal accents, plus WCAG AA Light theme tokens.
   - Update bracketed monospace section eyebrows (`[ 01 // ABOUT ]`, `[ 02 // STACK ]`, `[ 03 // SELECTED WORK ]`, `[ 04 // NETWORK ]`, `[ 05 // JOURNEY ]`, `[ 06 // CONTACT ]`).
2. **Minimalist Header (`Navbar.jsx`):**
   - Left: `RC // ROSWELL CRUZ` brand mark + monospace label.
   - Center: Section links (`About`, `Skills`, `Projects`, `Partners`, `Journey`).
   - Right: `ThemeToggle` + `#FACC15` `CONTACT ME` pill CTA.
3. **12-Column Editorial Bento Hero (`Hero.jsx`):**
   - Replace diagonal split-screen with a 12-column asymmetric Bento Hero:
     - **Main Bio Tile (`col-span 8`):** Pulsing yellow availability pill (`Available for Roles`), editorial greeting (`"Building clean, full-stack web experiences."` + `Roswell Cruz — Full-Stack Developer / UI Engineer`), `View Selected Work` (`ArrowUpRight`) CTA, and one-click `Copy Email` (`Copy`/`Check`).
     - **Portrait / Visual Tile (`col-span 4`):** Framed portrait card with subtle yellow corner crosshairs (`+`), live local time / location badge (`General Trias, PH`), and stacked social icon buttons (`Github`, `Linkedin`, `Mail` via `lucide-react`).
     - **Core Stack Strip (`col-span 12`):** Full-width horizontal strip displaying core stack highlights (`React`, `JavaScript`, `Node.js`, `Express.js`, `PostgreSQL`, `Prisma ORM`) with monochrome-to-yellow SVG icons.
4. **Tech Stack (`Skills.jsx` + `TechLogos.jsx`):**
   - Bento Category Cards with Lucide category badges (`Layers`, `Server`, `Database`, `ShieldCheck`, `Wrench`, `Palette`).
   - Crisp monochrome-to-yellow inline SVG brand logos for **HTML5, CSS3, JavaScript, React, Node.js, Express.js, PostgreSQL, Prisma ORM, JWT, Git, GitHub, VS Code, Postman, and Figma**, plus Lucide icons for conceptual items (`MonitorSmartphone` for Responsive Web Design, `Webhook` for REST API Development, `KeyRound` for Argon2, `GlobeLock` for CORS / Authentication and Authorization, `PenTool` for UI/UX Design).
   - Fixed `48px` (`h-12`) single-line uniform chips (`#0D0D0D` bg, `#1F1F1F` border) that illuminate border & SVG in `#FACC15` with a subtle `translateX(4px)` hover shift.
5. **Selected Projects (`Projects.jsx` + `ProjectCard.jsx`):**
   - Editorial case-study cards for `TodoFlow` and `Kapeniulit` with index numbers (`01`, `02`), category filter pills (`All`, `Full-Stack`, `Frontend`, `Backend`) with item counts, interactive preview mockup frame on hover, tech stack tags, and `Live Demo` (`ExternalLink`) + `Source Code` (`Github`) buttons.
6. **Partners & Collaborations (`Partners.jsx`, `#partners`):**
   - 4-column dashed architectural slots (`Partner 01` – `04`) featuring `Building2`, `Globe`, `Shield`, and `Rocket` icons, yellow-tinted `COMING SOON` pills, and an editorial CTA banner scrolling to `#contact`.
7. **Motion & Accessibility:**
   - Staggered entrance animations (`cubic-bezier(0.16, 1, 0.3, 1)`), subtle `-translate-y-1` lift on bento tiles, scroll-reveal transitions, and `@media (prefers-reduced-motion: reduce)` support.

### Out of Scope
- Custom backend, unverified partner logos, or fabricated personal email/URLs.

## 5. Data & Interface Contracts
- `TechLogos.jsx` maps all 14 brand names to crisp inline SVGs (`currentColor`) and maps conceptual skills (`Responsive Web Design`, `REST API Development`, `Argon2`, `CORS`, `Authentication and Authorization`, `UI/UX Design`) to `lucide-react` icons (`MonitorSmartphone`, `Webhook`, `KeyRound`, `GlobeLock`, `PenTool`).
- `ProjectCard.jsx` renders index (`01`, `02`), interactive preview frame, stack tags, and `Live Demo` (`ExternalLink`) + `Source Code` (`Github`) actions cleanly whether `liveUrl`/`githubUrl` are set or conditional.

## 6. Edge Cases, Error Handling & Security
- `Hero.jsx` live local time / `General Trias, PH` badge formats cleanly in browser and jsdom without crashing.
- `IntersectionObserver` remains guarded for jsdom/SSR.
- Mobile (`< 768px` / `< 1024px`) collapses the 12-col Hero Bento into a clean single-column stack with zero horizontal overflow.

## 7. Acceptance Criteria
- [ ] AC-1: `src/styles/variables.css`, `global.css`, and `responsive.css` implement `ADR-005` (`#0A0A0A` canvas, `#111111` bento tiles, `#222222` borders, `#0D0D0D`/`#1F1F1F` `48px` skill chips, `#FACC15` focal accents, Light/Dark themes, `prefers-reduced-motion`).
- [ ] AC-2: `Navbar.jsx` renders `RC // ROSWELL CRUZ`, center nav links (`About`, `Skills`, `Projects`, `Partners`, `Journey`), `ThemeToggle`, and `CONTACT ME` pill CTA.
- [ ] AC-3: `Hero.jsx` renders the 12-col Editorial Bento Hero (Bio Tile 8-col with `"Building clean, full-stack web experiences."`, `View Selected Work`, `Copy Email`; Portrait Tile 4-col with yellow corner crosshairs `+`, `General Trias, PH` badge, and `Github`/`Linkedin`/`Mail` buttons; Core Stack Strip 12-col with SVG icons).
- [ ] AC-4: `Skills.jsx` & `TechLogos.jsx` render uniform `48px` chips with all 14 inline SVG brand logos + Lucide conceptual icons (`MonitorSmartphone`, `Webhook`, `KeyRound`, `GlobeLock`, `PenTool`) and `translateX(4px)` + `#FACC15` hover illumination.
- [ ] AC-5: `Projects.jsx` & `ProjectCard.jsx` render editorial case-study cards (`01`, `02`) with preview mockup frame on hover and `Live Demo` (`ExternalLink`) + `Source Code` (`Github`) buttons.
- [ ] AC-6: `Partners.jsx` renders `[ 04 // NETWORK ]`, 4 dashed `Partner 01`–`04` slots (`Building2`, `Globe`, `Shield`, `Rocket`), `COMING SOON` yellow-tinted pills, and editorial CTA banner scrolling to `#contact`.
- [ ] AC-7: `npm test` and `npm run build` pass with zero errors.

## 8. Open Questions & Ambiguities
None — all ambiguities resolved.
