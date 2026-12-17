---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-15T04:01:32Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 12423989420ec0116b02685e9999237576777e011219ffd7de7fae747c7d67e4
---

# Specification: FEAT-004 — Hero & Navbar Editorial Redesign (ADR-006)

## 1. Traceability
- **Roadmap Phase:** `FEATURES`
- **Specification ID:** `FEAT-004`
- **Depends On:** `FEAT-003` (and approved `docs/design/design-system.md` v8 / `ADR-006`)
- **Project Context References:** Sections 4.1 (Theme System), 4.2 (Website Sections & Navigation), 5 (Technology Stack & Architectural Constraints), 7 (Non-Functional Requirements)

## 2. Verbatim Raw Request
> `/agentic-feature Implement ADR-006 Hero & Navbar Editorial Redesign`
> (Implementing approved `docs/design/design-system.md` v8 / `ADR-006`.)

## 3. Context Impact Summary
- **Project Context (`docs/context/project-context.md` v2):** Preserves static React + Vite architecture, flash-free Light/Dark theme toggle (`localStorage` + `prefers-color-scheme`), all section IDs (`#hero`, `#about`, `#skills`, `#projects`, `#partners`, `#journey`, `#contact`), all downstream sections (`About`, `Skills`, `Projects`, `Partners`, `Journey`, `Contact`), and owner-verified content rules.
- **Design System (`docs/design/design-system.md` v8 & `docs/design/tokens.json`):** Updates `Navbar.jsx` and `Hero.jsx` (plus supporting styles in `global.css` and `responsive.css`) to match the Black & Gold/Yellow editorial hero mockup with a dedicated right-side portrait slot for `/roswell-portrait.png`, Lucide navigation icons, animated blinking `|` cursor, and a 3-column mini stats bar.
- **Affected Files:**
  - Components: `src/components/Navbar.jsx`
  - Sections: `src/sections/Hero.jsx`
  - Stylesheets: `src/styles/global.css`, `src/styles/responsive.css`
  - Tests: `src/test/*.test.jsx`

## 4. Objective & Scope
### In Scope
1. **Navbar (`src/components/Navbar.jsx`):**
   - **Left:** Custom gold/yellow geometric `RC` monogram + `Roswell Cruz` (bold primary text) and `Full-Stack Developer` subtitle (muted text), separated from center nav by a subtle vertical divider (`border-right: 1px solid var(--border-subtle)`).
   - **Center Nav Links (with `lucide-react` icons):**
     - `Home` (`Home` icon, active yellow underline indicator -> `#hero`)
     - `About` (`User` icon -> `#about`)
     - `Skills` (`Layers` icon -> `#skills`)
     - `Projects` (`FolderGit2` icon -> `#projects`)
     - `Partners` (`Handshake` icon -> `#partners`)
     - `Journey` (`Compass` icon -> `#journey`)
   - **Right Action:** Pill-shaped `Download CV` button (`border: 1px solid rgba(250, 204, 21, 0.6)`, yellow text, hover fills `#FACC15` with `#0A0A0A` text) with Lucide `Download` icon (linking to `/roswell-cv.pdf` with `download` attribute), alongside `Contact` anchor link and `ThemeToggle` to preserve Light/Dark theme switching.
   - Preserve accessible mobile menu drawer with matching links and `Download CV` action.
2. **Hero Left Column (`src/sections/Hero.jsx`):**
   - **Availability Pill:** Dark green/gold tinted pill with pulsing indicator dot: `Available for Opportunities`.
   - **Headline:**
     - Line 1: `Hi, I'm` (bold `--text-primary`).
     - Line 2: `Roswell Cruz` (ExtraBold `#FACC15` / `--accent-text` with subtle warm text-shadow glow `0 0 28px rgba(250, 204, 21, 0.28)` and an animated blinking `|` cursor).
   - **Subheadline & Bio:**
     - `Full-Stack Developer — Building responsive, user-focused web experiences.`
     - `I craft modern and performant web applications with clean code and great design.`
   - **Primary & Secondary CTAs:**
     - Primary: Solid yellow pill `View My Projects` (`Code2` and `ArrowRight` icons, `#0A0A0A` text on `#FACC15`).
     - Secondary: Outlined pill `Contact Me` (`Mail` icon, `1px solid rgba(250, 204, 21, 0.4)`).
   - **Bottom 3-Column Mini Stats Row** (separated by `border-right: 1px solid var(--border-subtle)`):
     - `4+` `Projects Built` (`Folder` icon)
     - `100%` `Dedication` (`Star` icon)
     - `Always` `Learning` (`Zap` icon)
3. **Hero Right Column (`src/sections/Hero.jsx`):**
   - High-contrast right-side stage (`display: flex; align-items: flex-end; justify-content: center`) featuring:
     - Ambient warm golden radial backlight (`rgba(250, 204, 21, 0.15)` + `blur`) behind the subject.
     - Optional subtle dark architectural backdrop grid and warm top accent light bar.
     - `<img src="/roswell-portrait.png" alt="Roswell Cruz" />` (`max-height: 520px`, `object-fit: contain`, `object-position: bottom`, drop shadow) with a bottom fade overlay (`linear-gradient(to top, var(--bg-primary), transparent)`).
     - Clean fallback frame rendered via `onError` state if `/roswell-portrait.png` is not yet present in `public/`, ensuring the layout never breaks.
4. **Motion & Responsive Polish (`src/styles/global.css`, `src/styles/responsive.css`):**
   - Smooth CSS keyframe blinking cursor (`@keyframes hero-cursor-blink`) and pulsing availability dot, disabled under `@media (prefers-reduced-motion: reduce)`.
   - Responsive stacking below `1024px` / `768px` with zero horizontal overflow.

### Out of Scope
- Modifying `#about`, `#skills`, `#projects`, `#partners`, `#journey`, or `#contact` content or architecture.
- Fabricating external CV URLs or partner logos.

## 5. Data & Interface Contracts
- `Navbar.jsx` exports default `Navbar` accepting `{ theme, onToggleTheme }` (preserving existing `App.jsx` interface).
- `Hero.jsx` exports default `Hero` with zero required props, managing local `portraitError` boolean state for `/roswell-portrait.png` fallback.

## 6. Edge Cases, Error Handling & Security
- When `/roswell-portrait.png` fails to load (`onError`), `Hero.jsx` swaps cleanly to an editorial portrait placeholder frame (`RC` monogram / `Portrait Ready` label) so no broken image icon appears.
- `prefers-reduced-motion: reduce` disables blinking cursor and pulse animations.

## 7. Acceptance Criteria
- [ ] AC-1: `Navbar.jsx` renders `RC` monogram + `Roswell Cruz` / `Full-Stack Developer` with vertical divider, center links (`Home`, `About`, `Skills`, `Projects`, `Partners`, `Journey`) with `lucide-react` icons (`Home`, `User`, `Layers`, `FolderGit2`, `Handshake`, `Compass`) and active underline indicator, plus `Download CV` pill button (`Download` icon) and `ThemeToggle`.
- [ ] AC-2: `Hero.jsx` left column renders `Available for Opportunities` pulsing pill, `Hi, I'm` + glowing `Roswell Cruz` with blinking `|` cursor, subheadline & bio, `View My Projects` (`Code2`, `ArrowRight`) + `Contact Me` (`Mail`) CTAs, and 3-column mini stats row (`4+ Projects Built`, `100% Dedication`, `Always Learning`).
- [ ] AC-3: `Hero.jsx` right column renders ambient golden radial backlight, architectural backdrop grid + top accent bar, `<img src="/roswell-portrait.png" alt="Roswell Cruz" />` with bottom fade overlay, and an `onError` fallback frame if `/roswell-portrait.png` is missing.
- [ ] AC-4: `global.css` and `responsive.css` use CSS custom properties from `variables.css` (no hardcoded hex/rgb outside `variables.css`), honor `@media (prefers-reduced-motion: reduce)`, and stack cleanly on mobile/tablet.
- [ ] AC-5: `npm test` and `npm run build` pass with zero errors.

## 8. Open Questions & Ambiguities
None — all requirements are resolved by `docs/design/design-system.md` (v8) and `ADR-006`.
