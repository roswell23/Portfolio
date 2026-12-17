# Implementation Plan: FEAT-002 — Black & Yellow Diagonal Split-Screen Redesign (ADR-004)

## 1. Technical Approach
Implement `ADR-004` (`docs/design/design-system.md` v5 & `docs/design/tokens.json`) on top of the existing modular CSS3 + React 18 + Vite 6 static architecture:
- **Theme Tokens (`src/styles/variables.css`):** Define `[data-theme="dark"]` with Deep Matte Black (`#0A0A0A`), Charcoal (`#141414`), `#262626` borders, `#FAFAFA` / `#A3A3A3` text, and Vibrant Yellow (`#FACC15` / `#EAB308`) accents with `#0A0A0A` contrast text; define `[data-theme="light"]` with `#FAFAFA` / `#F4F4F5` surfaces, `#0A0A0A` primary text, `#FACC15` solid CTAs, and WCAG AA `#A16207` inline accent text; add `--hero-split-left-bg`, `--hero-split-left-text`, and `--hero-split-right-bg`.
- **Navbar (`src/components/Navbar.jsx`):** Render a custom geometric `RC` angled hexagonal SVG monogram paired with a Lucide `Terminal` accent on the left; update `NAV_LINKS` to include `Partners` (`#partners`), keep scroll-spy active highlighting, yellow underline hover animation, `ThemeToggle`, and a high-contrast `CONTACT ME` pill CTA.
- **Diagonal Split-Screen Hero (`src/sections/Hero.jsx`):** Full-viewport (`min-height: 100vh`) asymmetric diagonal split-screen (`~52%` left panel with `~12deg` `clip-path` slash on `>= 768px`, `~48%` `#0A0A0A` right panel with developer portrait/avatar frame and yellow geometric accent; stacks cleanly `< 768px`). Left content includes pulsing availability pill, `Hi, I am` / `Roswell Cruz` / `Full-Stack Developer / UI Engineer`, 3 tactile square Lucide buttons (`Mail`, `Github`, `Linkedin`), and `View Projects` (`ArrowUpRight`) + `Copy Email` (`Copy`/`Check`) CTAs, plus staggered fade-up and diagonal wipe reveal animations.
- **Tech Stack (`src/components/TechLogos.jsx` + `src/sections/Skills.jsx`):** Provide crisp monochrome-to-yellow inline SVG brand logos (`React`, `JavaScript`, `Node.js`, `Express.js`, `PostgreSQL`, `Prisma ORM`, `JWT`, `Argon2`, `Git`, `Figma`) and Lucide category icons (`Layers`, `Cpu`, etc.). Render tech items in `#141414` (`--bg-elevated`) cards with `1px solid var(--border-subtle)` borders that transition to `#FACC15` border, `#FACC15` SVG illumination, and radial yellow glow on hover, plus `IntersectionObserver` scroll-reveal (with jsdom guard).
- **Partners & Collaborations (`src/sections/Partners.jsx` + `src/App.jsx`):** Add `#partners` between `#projects` and `#journey`, featuring `04 // NETWORK` with Lucide `Handshake`, 4 dashed `Coming Soon` partner slots (`Building2`, `Globe`, `ShieldCheck`, `Rocket`), and an interactive `"Open for Agency & Startup Partnerships"` / `"Become a Partner"` CTA card scrolling to `#contact`. Update `#journey` (`05 / Journey`) and `#contact` (`06 / Contact`) indices.

## 2. Planned File Changes
### Create
- `src/components/TechLogos.jsx` — Monochrome-to-yellow inline SVG brand logo components (`React`, `JavaScript`, `Node.js`, `Express.js`, `PostgreSQL`, `Prisma ORM`, `JWT`, `Argon2`, `Git`, `Figma`) + lookup helper.
- `src/sections/Partners.jsx` — New **Trusted Partners & Collaborations** (`#partners`) section with `04 // NETWORK`, 4 dashed `Coming Soon` slots, and `"Become a Partner"` CTA card.
- `src/test/partners.test.jsx` — Unit & accessibility tests for `#partners`.

### Modify
- `src/styles/variables.css` — Apply `ADR-004` Black & Yellow dark/light theme tokens and Hero split tokens.
- `src/styles/global.css` — Add diagonal split-screen Hero, `RC` monogram & yellow underline Navbar, SVG tech card hover illumination, Partners dashed grid & CTA card, staggered fade-up / diagonal wipe / scroll-reveal animations, and `prefers-reduced-motion` overrides.
- `src/styles/responsive.css` — Stack diagonal split-screen Hero cleanly below `768px` without text clipping and adjust Partners grid breakpoints (`4-col` -> `2-col` -> `1-col`).
- `src/components/Navbar.jsx` — Add `RC` monogram SVG + `Terminal` icon, `#partners` link, and `CONTACT ME` pill CTA.
- `src/sections/Hero.jsx` — Implement diagonal split-screen Hero with `Hi, I am`, `Roswell Cruz`, `Full-Stack Developer / UI Engineer`, 3 square Lucide quick-action buttons, `View Projects` + `Copy Email` CTAs, and right-panel portrait container.
- `src/sections/Skills.jsx` — Integrate `TechLogos.jsx` SVG brand logos, Lucide category icons, and guarded `IntersectionObserver` scroll-reveal.
- `src/sections/Journey.jsx` & `src/sections/Contact.jsx` — Update section eyebrow indices to `05 / Journey` and `06 / Contact`.
- `src/App.jsx` — Render `<Partners />` between `<Projects />` and `<Journey />`.
- `src/test/navigation.test.jsx`, `src/test/hero-about.test.jsx`, `src/test/skills.test.jsx`, `src/test/journey-contact.test.jsx`, `src/test/seo-a11y-build.test.jsx` — Update/add assertions for `ADR-004` features.

## 3. Data & Migration Plan
None — static frontend only; no database or backend migrations.

## 4. Verification & Test Strategy
- **AC-1 (Tokens & Zero Hardcoded Colors):** Verify `variables.css` contains `#0A0A0A`, `#141414`, `#262626`, `#FACC15`, `#EAB308`, and `scaffold.test.jsx` / `theme.test.jsx` pass.
- **AC-2 (Navbar):** Test `RC` monogram SVG, `Partners` nav link, `CONTACT ME` CTA, and `ThemeToggle` in `navigation.test.jsx`.
- **AC-3 (Diagonal Split-Screen Hero):** Test `Hi, I am`, `Roswell Cruz`, `Full-Stack Developer / UI Engineer`, 3 square action buttons (`Mail`, `Github`, `Linkedin`), `View Projects`, `Copy Email` feedback, and portrait frame in `hero-about.test.jsx`.
- **AC-4 (Tech Stack SVG Cards):** Test SVG brand logos (`React`, `Node.js`, `PostgreSQL`, `Figma`, etc.) and all 6 skill categories in `skills.test.jsx`.
- **AC-5 (Partners Section):** Test `#partners`, `04 // NETWORK`, `Trusted Partners & Collaborations`, 4 `Coming Soon` slots, and `"Become a Partner"` `#contact` link in `partners.test.jsx`.
- **AC-6 & AC-7 (Preserved Content, A11y & Build):** Run `atool verify FEAT-002 --json` (`npm test` + `npm run build`) and confirm all tests and Vite production build pass.
