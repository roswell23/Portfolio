# Implementation Tasks: FEAT-002 — Black & Yellow Diagonal Split-Screen Redesign (ADR-004)

- [x] Task 1: Update `src/styles/variables.css`, `src/styles/global.css`, and `src/styles/responsive.css` with ADR-004 Black & Yellow theme tokens, diagonal split-screen Hero layout, Navbar underline & pill CTA styles, SVG tech card hover illumination, Partners grid styles, and `prefers-reduced-motion` animations
- [x] Task 2: Update `src/components/Navbar.jsx` with the custom `RC` geometric monogram SVG, Lucide `Terminal` accent, `#partners` nav link, and `CONTACT ME` pill CTA
- [x] Task 3: Redesign `src/sections/Hero.jsx` with the asymmetric diagonal split-screen layout, pulsing availability pill, `Hi, I am` / `Roswell Cruz` / `Full-Stack Developer / UI Engineer`, 3 square Lucide quick-action buttons, `View Projects` + `Copy Email` CTAs, and right-panel portrait container
- [x] Task 4: Create `src/components/TechLogos.jsx` and update `src/sections/Skills.jsx` with monochrome-to-yellow inline SVG brand logos, Lucide category icons, and guarded `IntersectionObserver` scroll-reveal
- [x] Task 5: Create `src/sections/Partners.jsx` (`#partners`, `04 // NETWORK`, 4 `Coming Soon` partner slots, `"Become a Partner"` CTA), wire it into `src/App.jsx`, and align section indices in `src/sections/Journey.jsx` and `src/sections/Contact.jsx`
- [x] Task 6: Add `src/test/partners.test.jsx` and update unit/integration tests for `Navbar`, `Hero`, `Skills`, and `App`, then run `atool verify FEAT-002 --json` (`npm test` + `npm run build`)
