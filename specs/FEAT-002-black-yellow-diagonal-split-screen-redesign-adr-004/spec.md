---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-14T17:28:38Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 42a2a9c9e8fe6e93ebecad5db5d7e432b98093800cbc95dd765ad02c02599748
---

# Specification: FEAT-002 — Black & Yellow Diagonal Split-Screen Redesign (ADR-004)

## 1. Traceability
- **Roadmap Phase:** `FEATURES`
- **Specification ID:** `FEAT-002`
- **Depends On:** `FEAT-001` (and approved `docs/design/design-system.md` v5 / `ADR-004`)
- **Project Context References:** Sections 4.1 (Theme System), 4.2 (Website Sections & Navigation), 5 (Technology Stack & Architectural Constraints), 7 (Non-Functional Requirements)

## 2. Verbatim Raw Request
> `/agentic-feature Implement ADR-004 Black & Yellow diagonal split-screen redesig`
> (Implementing approved `docs/design/design-system.md` v5 / `ADR-004`.)

## 3. Context Impact Summary
- **Project Context (`docs/context/project-context.md` v2):** Preserves static React + Vite architecture, flash-free Light/Dark theme toggle (`localStorage` + `prefers-color-scheme`), all 6 core section IDs (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`), all 6 skill categories, `TodoFlow` and `Kapeniulit` projects, and owner-verified content rules (no invented personal info or backend).
- **Design System (`docs/design/design-system.md` v5 & `docs/design/tokens.json`):** Transitions from `ADR-003` indigo palette to the approved Black (`#0A0A0A`), Charcoal (`#141414` / `#262626`), and Vibrant Yellow (`#FACC15` / `#EAB308`) palette with Light/Dark theme support, diagonal split-screen Hero, custom `RC` monogram Navbar, custom SVG tech logos, and the new **Trusted Partners & Collaborations** (`#partners`) section.
- **Affected Files:**
  - Stylesheets: `src/styles/variables.css`, `src/styles/global.css`, `src/styles/responsive.css`
  - Components: `src/components/Navbar.jsx`, `src/components/TechLogos.jsx` (new inline SVG brand logos helper)
  - Sections: `src/sections/Hero.jsx`, `src/sections/Skills.jsx`, `src/sections/Partners.jsx` (new `#partners` section), `src/sections/Journey.jsx` / `src/sections/Contact.jsx` (updated section index labels `05` / `06`)
  - App & Tests: `src/App.jsx`, `src/test/*.test.jsx`

## 4. Objective & Scope
### In Scope
1. **Color Palette & Theme Tokens (`variables.css`):** Update `[data-theme="dark"]` to Deep Matte Black (`#0A0A0A`), Charcoal (`#141414`), `#262626` borders, `#FAFAFA` / `#A3A3A3` text, and `#FACC15` / `#EAB308` yellow accents (with `#0A0A0A` contrast text). Update `[data-theme="light"]` to `#FAFAFA` / `#F4F4F5` surfaces, `#0A0A0A` text, `#FACC15` solid CTAs, and WCAG AA `#A16207` inline accent text.
2. **Navbar (`Navbar.jsx`):**
   - Left: Custom geometric `RC` angled hexagonal SVG monogram paired with Lucide `Terminal` (or `Code2`) accent.
   - Right: Navigation links (`About`, `Skills`, `Projects`, `Partners`, `Journey`) with yellow underline hover animations, active scroll-spy highlight, `ThemeToggle`, and a high-contrast `CONTACT ME` pill CTA (`#FACC15` bg, `#0A0A0A` text).
3. **Diagonal Split-Screen Hero (`Hero.jsx`):**
   - Full-viewport (`min-height: 100vh`) asymmetric diagonal split-screen (`~52%` left panel using `--hero-split-left-bg` with `~12deg` `clip-path` slash; `~48%` right panel solid `#0A0A0A` with a developer portrait/avatar placeholder container and yellow geometric glow/border accent).
   - Left content: Eyebrow pill (`Available for Full-Stack Roles`) with pulsing yellow dot / `Sparkles`, `Hi, I am`, ExtraBold `Roswell Cruz` heading, `Full-Stack Developer / UI Engineer` subtitle, three `44×44` square tactile quick-action icon buttons (`Mail`, `Github`, `Linkedin` from `lucide-react` with hover lift and yellow border/fill), and primary CTA row (`View Projects` with `ArrowUpRight`, `Copy Email` with `Copy`/`Check` feedback state).
   - Mobile (`< 768px`): Stack left and right panels cleanly without diagonal clipping of text or horizontal overflow.
4. **Tech Stack (`Skills.jsx` + `TechLogos.jsx`):**
   - Category headers paired with `lucide-react` icons (`Layers`, `Cpu`, etc.).
   - Crisp monochrome-to-yellow inline SVG brand logos for core stack items (**React**, **JavaScript**, **Node.js**, **Express.js**, **PostgreSQL**, **Prisma ORM**, **JWT**, **Argon2**, **Git**, **Figma**) inside `#141414` (`--bg-elevated`) cards with `1px solid var(--border-subtle)` borders.
   - Hover smoothly transitions border to `#FACC15`, illuminates the SVG logo in `#FACC15`, and reveals a subtle yellow radial glow.
5. **New Section — Trusted Partners & Collaborations (`Partners.jsx`, `#partners`):**
   - Placed between Projects (`#projects`) and Journey (`#journey`).
   - Header: Eyebrow `04 // NETWORK` with Lucide `Handshake` icon and title `Trusted Partners & Collaborations`.
   - 4-column responsive grid of explicit placeholder slots (`Partner Slot 01` – `04` with `Coming Soon` badges) using Lucide `Building2`, `Globe`, `ShieldCheck`, and `Rocket` icons inside dashed `var(--border-subtle)` frames.
   - Interactive CTA Card with `"Open for Agency & Startup Partnerships"` pill, Lucide `Clock` (`Coming Soon`), and a `"Become a Partner"` trigger scrolling to `#contact`.
6. **Section Index Alignment & Animations:**
   - Update section indices cleanly (`01 / ABOUT`, `02 / TECH STACK`, `03 / PROJECTS`, `04 // NETWORK`, `05 / JOURNEY`, `06 / CONTACT`).
   - Add staggered Hero entrance fade-up + subtle diagonal wipe reveal on load, `IntersectionObserver` scroll-reveal for Tech Stack & Partner cards, and full `@media (prefers-reduced-motion: reduce)` disablement.

### Out of Scope
- Backend services, contact form APIs, or inventing unverified partner logos, personal emails, or photo assets.
- Changing existing About copy, `TodoFlow` / `Kapeniulit` project data, or Journey milestones.

## 5. Data & Interface Contracts
- **Theme Tokens:** CSS custom properties in `src/styles/variables.css` matching `docs/design/tokens.json` (`--hero-split-left-bg`, `--hero-split-left-text`, `--hero-split-right-bg`, `--accent-primary: #FACC15`, `--accent-hover: #EAB308`, `--accent-contrast: #0A0A0A`, etc.).
- **Tech Logo Registry (`src/components/TechLogos.jsx`):** Maps skill names (`React`, `JavaScript`, `Node.js`, `Express.js`, `PostgreSQL`, `Prisma ORM`, `JWT`, `Argon2`, `Git`, `Figma`) to crisp monochrome-to-yellow inline SVGs (`currentColor`), falling back cleanly to a Lucide icon for other skills.
- **IntersectionObserver Guard:** Any scroll-reveal `IntersectionObserver` in `Skills.jsx` / `Partners.jsx` must guard `typeof IntersectionObserver !== 'undefined'` (falling back to visible state in jsdom/SSR).

## 6. Edge Cases, Error Handling & Security
- **Empty `socialLinks.js`:** Hero square action buttons (`Mail`, `Github`, `Linkedin`) and `Copy Email` must render cleanly without crashing if `socialLinks.js` values are empty (linking cleanly to `#contact` or `#` as fallback, and `Copy Email` handling missing clipboard or empty email gracefully).
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables staggered entrance transforms, diagonal wipe, pulsing dot, and card hover lift.
- **Mobile Viewport (`< 768px`):** Diagonal `clip-path` is disabled/reset on mobile so text is never clipped.

## 7. Acceptance Criteria
- [ ] AC-1: `src/styles/variables.css` implements the `ADR-004` Black (`#0A0A0A`), Charcoal (`#141414`/`#262626`), and Yellow (`#FACC15`/`#EAB308`) Dark theme tokens and WCAG AA Light theme tokens, with zero hardcoded hex colors outside `variables.css`.
- [ ] AC-2: `Navbar.jsx` renders the custom `RC` geometric monogram SVG + Lucide accent, nav links including `Partners`, `ThemeToggle`, and the `CONTACT ME` pill CTA.
- [ ] AC-3: `Hero.jsx` renders the diagonal split-screen layout (`min-height: 100vh` on desktop, clean vertical stack `< 768px`), availability pill, `Hi, I am` / `Roswell Cruz` / `Full-Stack Developer / UI Engineer`, 3 tactile square Lucide icon buttons (`Mail`, `Github`, `Linkedin`), `View Projects` + `Copy Email` CTAs, and right-panel portrait container.
- [ ] AC-4: `Skills.jsx` renders Lucide category header icons and monochrome-to-yellow inline SVG brand logos (`React`, `JavaScript`, `Node.js`, `Express.js`, `PostgreSQL`, `Prisma ORM`, `JWT`, `Argon2`, `Git`, `Figma`) with yellow border & radial glow hover states.
- [ ] AC-5: `Partners.jsx` (`#partners`) renders `04 // NETWORK`, `Trusted Partners & Collaborations`, 4 dashed `Coming Soon` partner slots (`Building2`, `Globe`, `ShieldCheck`, `Rocket`), and the `"Open for Agency & Startup Partnerships"` / `"Become a Partner"` CTA card scrolling to `#contact`.
- [ ] AC-6: All existing portfolio content (`#about`, `#projects` with `TodoFlow` & `Kapeniulit`, `#journey`, `#contact`) remains intact, and `prefers-reduced-motion` disables motion transforms.
- [ ] AC-7: `npm test` and `npm run build` pass with zero errors.

## 8. Open Questions & Ambiguities
None — all ambiguities resolved.
