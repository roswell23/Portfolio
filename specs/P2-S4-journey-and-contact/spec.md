---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-14T12:26:03Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 62d57d83300c46b1f10717dc36b4d8be41917f443f43a1ac5ac81624c28dbf17
---

# Specification: P2-S4 — Development Journey & Contact Sections

## 1. Traceability
- **Roadmap Phase:** `PHASE-2` — Portfolio Content Sections & Client-Side Data Modules
- **Specification ID:** `P2-S4`
- **Depends On:** `P2-S1`
- **Project Context References:** Section 4.2 (Items 5 & 6: Development Journey, Contact), Section 4.3 (Content & Development Rules), Section 6 (External Integrations & Interfaces)
- **Design System References:** Sections 3, 5, 6, 7, 8, 9 (Journey Timeline, Buttons, Empty State, Light/Dark Tokens, Accessibility)

## 2. Objective & Scope
### In Scope
- Create `src/data/journey.js` exporting `JOURNEY_MILESTONES` covering learning milestones, academic background, project development focus, and future development goals without inventing employment history or unverified dates/titles.
- Create `src/sections/Journey.jsx` rendering `#journey` (`aria-labelledby="journey-heading"`) with `<SectionTitle />` and a clean hairline vertical timeline (`.journey-timeline`, `.journey-item`) displaying period/category badge, `<h3>` title, and verified summary.
- Create `src/sections/Contact.jsx` rendering `#contact` (`section section-alt`, `aria-labelledby="contact-heading"`) with `<SectionTitle />`, conditional `mailto:` email action when `CONTACT_EMAIL` is verified, conditional verified social links from `getVerifiedSocialLinks()`, and an accessible fallback notice when contact channels are not yet configured (`null`).
- Wire `<Journey />` and `<Contact />` into `src/App.jsx`, removing `SHELL_SECTIONS` completely so all six portfolio sections (`Hero`, `About`, `Skills`, `Projects`, `Journey`, `Contact`) are real components.
- Add modular CSS rules in `src/styles/global.css` and `src/styles/responsive.css` using centralized CSS variables only.
- Add Vitest + React Testing Library tests in `src/test/journey-contact.test.jsx` covering Journey timeline rendering, Contact conditional `mailto:` and social links, safe external link attributes, and full `<App />` section rendering.

### Out of Scope
- Invented employment history, company names, job titles, or unverified dates.
- Launch contact form or third-party form backend integration (explicitly deferred per `project-context.md` Section 4.2 Item 6).
- Any custom backend or server-side email endpoint.

## 3. Functional Requirements
1. **Static Journey Data (`src/data/journey.js`):**
   - Export `JOURNEY_MILESTONES` as an ordered array of verified milestone objects `{ id, category, period, title, summary }`:
     - Covers: Academic Foundation, Frontend Engineering, Full-Stack & Security Focus (`TodoFlow` / `Kapeniulit` stack concepts), and Future Goals.
     - Strictly omits fabricated employment history, employers, or invented dates (`period` uses honest descriptive labels such as `'Foundation'`, `'Frontend'`, `'Full-Stack'`, `'Next'`).
2. **Journey Section (`src/sections/Journey.jsx`):**
   - Render `<section id="journey" className="section" aria-labelledby="journey-heading">` inside `.container`.
   - Use `<SectionTitle eyebrow="04 / Journey" title="Development Journey" lead="Learning milestones, technical focus areas, and goals shaping my growth as a full-stack developer." titleId="journey-heading" />`.
   - Render `<ol className="journey-timeline">` with `.journey-item` entries containing:
     - Decorative timeline node dot (`.journey-node`, `aria-hidden="true"`).
     - Category/period label (`.journey-badge`).
     - `<h3>` milestone title and `<p>` summary.
3. **Contact Section (`src/sections/Contact.jsx`):**
   - Render `<section id="contact" className="section section-alt" aria-labelledby="contact-heading">` inside `.container`.
   - Use `<SectionTitle eyebrow="05 / Contact" title="Contact" lead="Open to developer opportunities, project collaborations, and technical conversations." titleId="contact-heading" />`.
   - Accept optional `email = CONTACT_EMAIL` and `socialLinks = getVerifiedSocialLinks()` props for testability.
   - When `email` is a non-empty string, render a primary `mailto:${email}` link button with a decorative `Mail` Lucide icon (`aria-hidden="true"`).
   - When `socialLinks.length > 0`, render a `<ul className="contact-social-list" aria-label="Contact social links">` with external links (`target="_blank" rel="noopener noreferrer"`).
   - When neither `email` nor `socialLinks` is configured (`null` / `[]`), render a clean `.empty-state-card` (`role="status"`) noting that direct contact channels will appear once owner-verified details are added to `src/data/socialLinks.js`.
4. **App Integration (`src/App.jsx`):**
   - Replace remaining `SHELL_SECTIONS` loop with `<Journey />` and `<Contact />` inside `<main id="main-content">`.

## 4. Data & Interface Contracts
- `src/data/journey.js`:
  - `JOURNEY_MILESTONES`: `Array<{ id: string, category: string, period: string, title: string, summary: string }>`
- `src/sections/Journey.jsx`:
  - Default export `Journey({ milestones = JOURNEY_MILESTONES })`
- `src/sections/Contact.jsx`:
  - Default export `Contact({ email = CONTACT_EMAIL, socialLinks = getVerifiedSocialLinks() })`

## 5. Edge Cases, Error Handling & Security
- **Unverified Contact Info:** `CONTACT_EMAIL = null` and `SOCIAL_LINKS` with `url: null` never render broken `mailto:null` or `href="#"` links.
- **External Link Safety:** Verified social links always include `target="_blank" rel="noopener noreferrer"`.
- **Empty Milestones Guard:** Guard `milestones` with `Array.isArray(milestones)` and `.length > 0` check.

## 6. Acceptance Criteria
- [ ] `src/data/journey.js` and `src/sections/Journey.jsx` render verified learning milestones and goals in a vertical hairline timeline without inventing employment history
- [ ] `src/sections/Contact.jsx` conditionally renders `mailto:` and verified social links from `src/data/socialLinks.js` with `target="_blank" rel="noopener noreferrer"` and clean fallback when unconfigured
- [ ] `src/App.jsx` renders all six sections (`Hero`, `About`, `Skills`, `Projects`, `Journey`, `Contact`) with zero remaining shell placeholders
- [ ] Both sections use centralized CSS variables only (zero hardcoded colors) and support Light/Dark themes and responsive layouts
- [ ] `npm test` and `npm run build` pass with all new and existing tests green

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
