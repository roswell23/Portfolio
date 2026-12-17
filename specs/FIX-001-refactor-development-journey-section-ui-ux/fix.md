---
artifact: fix
status: approved
version: 2
updated_at: '2026-12-15T09:30:21Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 7ddc483417829cd56a29de0fdb3c028f1059052d5a8cb9e4fecdb41973a0cfe1
---

# Bug Fix: FIX-001 — Refactor Development Journey Section UI/UX

## 1. Traceability & Context Links
- **Fix ID:** `FIX-001`
- **Related Spec / Feature:** `P2-S4` / `FEAT-001`
- **Affected Invariants:** `docs/context/project-context.md` (Section 4.2.5 Development Journey — no invented employment history or unverified dates; Section 4.3 — no placeholder information as verified personal data), `docs/design/design-system.md` (existing CSS custom properties in `src/styles/variables.css`, Light/Dark theme support, zero hardcoded hex/rgb values outside `variables.css`, `prefers-reduced-motion` support).

## 2. Verbatim Raw Bug Report
> `Act as a Senior UI/UX Designer and Frontend Engineer. Refactor my "Development Journey" section so it feels like a high-end, client-focused software engineer portfolio rather than a generic student timeline.`
>
> `Strict Color & Design System Constraint:`
> `- DO NOT introduce any new colors, hex codes, or custom palette values.`
> `- Strictly reuse the existing color palette, CSS variables, Tailwind theme tokens, card surfaces, border styles, and primary accent tokens already defined in my codebase.`
>
> `UI & UX Refactor Requirements:`
> `1. Replace the generic vertical timeline with an Interactive Milestone Switcher (horizontal pill tabs by year/phase on desktop, clean swipeable/stacked tabs on mobile) OR a clean 2-column Bento layout highlighting "Current Focus" vs. "Background & Education".`
> `2. Client-Focused Copy & Hierarchy:`
> `   - Keep descriptions concise (max 2 lines per item) focusing on engineering capability, UI/UX execution, and real-world problem solving rather than basic coursework.`
> `   - Add a subtle "Present" / active indicator badge using my existing accent token on the latest milestone.`
> `   - Include compact tech-stack badges at the bottom of each milestone card using my existing secondary/muted badge tokens.`
> `3. Clean Spacing & Scannability:`
> `   - Ensure generous padding, crisp typography hierarchy (Title -> Role/Context -> 1-2 line impact summary -> Tech badges), and subtle hover transitions matching the rest of my site.`

## 3. Symptom & Reproduction
- **Observed Behavior:**
  - `src/sections/Journey.jsx` renders a generic vertical numbered timeline (`ol.journey-timeline` with `.journey-node` `01`–`04` and stacked `.journey-card.spotlight-card` items).
  - `src/data/journey.js` uses academic/student-oriented framing (`"Academic Background"`, `"Development Goals"`, `"Foundation"`, `"Next"`) and prose summaries without compact tech-stack badges or an active `"Present"` indicator on the latest milestone.
- **Expected Behavior:**
  - `#journey` presents a high-end, client-focused layout (Interactive Milestone Switcher OR 2-column Bento layout) strictly reusing existing CSS variables from `src/styles/variables.css` (zero new hex/rgb colors).
  - Concise client-focused copy (max 2 lines per item) with crisp hierarchy (`Title -> Role/Context -> 1-2 line impact summary -> Tech badges`), a subtle `"Present"` / active indicator badge on the latest milestone using existing accent tokens, and compact tech-stack badges using existing secondary/muted badge tokens.
- **Reproduction Steps:**
  1. Open the portfolio and scroll to `#journey` (`Development Journey`).
  2. Observe the stacked vertical timeline (`01`–`04`), student-style milestone copy, and absence of tech-stack badges or an active `"Present"` indicator.

## 4. Root Cause Analysis
- **Location:**
  - `src/sections/Journey.jsx` (`Journey` component)
  - `src/data/journey.js` (`JOURNEY_MILESTONES` array)
  - `src/styles/global.css` (`.journey-timeline`, `.journey-item`, `.journey-node`, `.journey-card`, `.journey-meta`, `.journey-badge`, `.journey-category`, `.journey-title`, `.journey-summary` around lines 1407–1485)
  - `src/styles/responsive.css` (`.journey-timeline`, `.journey-card` around lines 75–85)
  - `src/test/journey-contact.test.jsx` (Journey timeline test asserting `.journey-node` `['01', '02', '03', '04']`)
- **Why It Happens:**
  - `Journey.jsx` and `journey.js` were originally implemented for `P2-S4` / `FEAT-001` as a linear 4-step vertical timeline (`ol.journey-timeline`) focused on learning progression rather than an interactive switcher or bento showcase of client-facing engineering capabilities.

## 5. Surgical Fix Plan & Scope Boundaries
### In Scope (Files & Changes)
- `src/data/journey.js`: Preserve the existing verified `summary` prose for each milestone; update the latest milestone (`future-goals`) `period` from `'Next'` to `'Present'` with `isCurrent: true` (keeping non-dated phase labels: `Foundation`, `Frontend`, `Full-Stack`, `Present`); and add a `techs` array per milestone using verified technologies from `project-context.md` / `skills.js`.
- `src/sections/Journey.jsx`: Replace the vertical `ol.journey-timeline` markup with an **Interactive Milestone Switcher** (accessible `tablist` / `tab` horizontal pill tabs on desktop, clean scrollable/stacked tabs on mobile, defaulting to the `'Present'` milestone or first tab—let's default to `'Present'` or allow clicking any phase tab—with a focused `tabpanel` detail card showing `Title -> Role/Context -> existing summary -> compact tech-stack badges`, plus a `"Present"` active indicator badge using existing accent tokens on the latest milestone).
- `src/styles/global.css` & `src/styles/responsive.css`: Replace/update `.journey-*` styles using only existing `variables.css` tokens (`--bg-surface`, `--border-subtle`, `--accent-primary`, `--accent-soft`, `--text-primary`, `--text-secondary`, etc.), generous padding, crisp typography hierarchy, and subtle hover transitions matching the site (`prefers-reduced-motion` safe).
- `src/test/journey-contact.test.jsx`: Update the Journey test to verify the Interactive Milestone Switcher tabs, `"Present"` active indicator badge, tech-stack badges, and tab-switching interaction.

### Out of Scope
- No new colors, hex codes, or `rgba(...)` values outside `src/styles/variables.css`.
- No invented employment history, client names, or unverified calendar dates.
- No changes to unrelated sections (`Hero`, `About`, `Skills`, `Projects`, `Partners`, `Contact`) or unrelated CSS/test files.

## 6. Regression Test Plan & Verification Criteria
- [ ] `#journey` renders as an Interactive Milestone Switcher in both Light and Dark themes using zero hardcoded colors outside `src/styles/variables.css`.
- [ ] Phase tabs (`Foundation`, `Frontend`, `Full-Stack`, `Present`) switch the active milestone detail card cleanly on click/keyboard, with `"Present"` displaying the active indicator badge using existing accent tokens.
- [ ] Existing verified milestone summaries are preserved and each milestone displays compact tech-stack badges using existing secondary/muted tokens.
- [ ] Updated Journey tests in `src/test/journey-contact.test.jsx` pass and `npm run build` succeeds.

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
