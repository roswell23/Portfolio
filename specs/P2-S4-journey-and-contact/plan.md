# Implementation Plan: P2-S4 — Development Journey & Contact Sections

## 1. Technical Approach
- **Static Journey Data (`src/data/journey.js`):** Export `JOURNEY_MILESTONES` covering Academic Foundation, Frontend Engineering, Full-Stack & Security Focus, and Future Development Goals without inventing employment history, employers, or unverified dates.
- **Journey Section (`src/sections/Journey.jsx`):** Reuse `<SectionTitle />` on `#journey` (`aria-labelledby="journey-heading"`), rendering a hairline vertical `<ol className="journey-timeline">` with `.journey-node` (`aria-hidden="true"`), `.journey-badge`, `<h3>` title, and summary.
- **Contact Section (`src/sections/Contact.jsx`):** Reuse `<SectionTitle />` on `#contact` (`section section-alt`, `aria-labelledby="contact-heading"`). Read `CONTACT_EMAIL` and `getVerifiedSocialLinks()` from `src/data/socialLinks.js` (overridable via props for testing). Conditionally render `mailto:${email}` primary CTA (`Mail` Lucide icon) and external social links (`target="_blank" rel="noopener noreferrer"`), or a `.empty-state-card` (`role="status"`) when neither is configured.
- **App Integration (`src/App.jsx`):** Replace `SHELL_SECTIONS` completely with `<Journey />` and `<Contact />` so all 6 sections are real components.
- **Styling (`src/styles/global.css`, `src/styles/responsive.css`):** Add `.journey-timeline`, `.journey-item`, `.journey-node`, `.journey-badge`, `.contact-card`, `.contact-actions`, and `.contact-social-list` rules using CSS custom properties only.

## 2. Planned File Changes
### Create
- `src/data/journey.js` — `JOURNEY_MILESTONES` static data module
- `src/sections/Journey.jsx` — Hairline vertical timeline `#journey` section
- `src/sections/Contact.jsx` — Launch `#contact` section (`mailto:` + verified social links)
- `src/test/journey-contact.test.jsx` — Unit and integration tests for `Journey`, `Contact`, and full `<App />`

### Modify
- `src/App.jsx` — Replace `SHELL_SECTIONS` with `<Journey />` and `<Contact />`
- `src/styles/global.css` — Add Journey timeline and Contact layout styles using CSS variables

## 3. Data & Migration Plan
None — static frontend JavaScript data modules only.

## 4. Verification & Test Strategy
- **AC 1 (Journey timeline & no invented employment):** Tests verify `JOURNEY_MILESTONES` renders as an ordered timeline with `<h2>` -> `<h3>` hierarchy and zero fabricated employment entries.
- **AC 2 (Contact conditional rendering & safe links):** Tests verify unconfigured default renders `.empty-state-card` (`role="status"`) with no `mailto:` or `#` links, while verified props render `mailto:` and `target="_blank" rel="noopener noreferrer"` links.
- **AC 3 & 4 (Full App integration & styling):** Tests verify all 6 sections render in `<App />`; `atool verify P2-S4 --json` confirms `npm test` and `npm run build` pass.
