---
artifact: fix
status: approved
version: 2
updated_at: '2026-12-17T14:54:07Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
  database: 0f90f42765356e5fb6107aa2910e07d2de7d04c208846a784cce57c53d2983d0
  design: 7ddc483417829cd56a29de0fdb3c028f1059052d5a8cb9e4fecdb41973a0cfe1
---

# Bug Fix: FIX-008 - Fix Skills Marquee Visual Defects

## 1. Traceability & Context Links
- **Fix ID:** `FIX-008`
- **Related Spec / Feature:** `FIX-007`, P2-S2 Tech Stack Marquee
- **Affected Invariants:** Project theme system, Light/Dark card contrast, accessibility, and existing Skills marquee regression coverage in `docs/context/project-context.md`

## 2. Verbatim Raw Bug Report
> Fix the visual bugs in the `#skills` marquee section (`CORE STACK` and `SECURITY, TOOLING & DESIGN`) for both Light Mode and Dark Mode.
>
> Scope:
> - Marquee container edge fade mask
> - Skill card surface colors (Light vs. Dark mode)
> - Duplicate skill icons (`HTML5`/`CSS3` and `CORS`/`Auth & Authz`)
>
> Requirements:
> 1. Fix the Edge Fade Mask (Remove Gray Gradient Overlays)
>    - Remove any overlaid `div` elements using `bg-gradient-to-r from-...` that cause muddy gray/black artifacts over the cards.
>    - Instead, apply a true CSS alpha `mask-image` directly on the marquee viewport container so cards fade cleanly into whatever background color is behind them (Light or Dark mode):
>      `mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);`
>      `-webkit-mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);`
> 2. Fix Light Mode vs. Dark Mode Card Surfaces
>    - Avoid hardcoding black cards in Light Mode. Make the card background theme-aware:
>      - Light Mode: `bg-white border border-zinc-200/90 text-zinc-900 shadow-sm`
>      - Dark Mode: `dark:bg-zinc-900/80 dark:border-zinc-800/80 dark:text-zinc-100`
>    - Keep the subtle amber/gold top-edge highlight (`via-amber-500/40 dark:via-amber-400/40`) and amber icon color (`text-amber-600 dark:text-amber-400`).
> 3. Fix Duplicate Icons
>    - `HTML5` vs. `CSS3`: Give `HTML5` and `CSS3` distinct icons (e.g., official HTML5 badge/code icon vs. CSS3 shield/style icon).
>    - `CORS` vs. `Auth & Authz`: Give `CORS` a network/globe-transfer icon (e.g., `Globe` or `ArrowLeftRight`) and `Auth & Authz` a security shield icon (e.g., `ShieldCheck`).
>
> Verification Checklist:
> - Left and right marquee edges fade smoothly into the page background with zero gray/black gradient bars over cards.
> - In Light Mode, cards render cleanly with a white surface and subtle border (not harsh black blocks).
> - In Dark Mode, cards retain the sleek dark surface with subtle amber top glow.
> - `HTML5` and `CSS3` have distinct icons.
> - `CORS` and `Auth & Authz` have distinct icons.

## 3. Symptom & Reproduction
- **Observed Behavior:** The Skills marquee may show gray or muddy edge artifacts, card surfaces do not clearly follow Light/Dark theme tokens, and reviewers may consider the HTML/CSS and CORS/auth icon pairings visually duplicated or unclear.
- **Expected Behavior:** Both marquee rows fade directly into the active page background, Light cards use a clean white/elevated surface, Dark cards use a subdued dark surface with amber accents, and all named skill pairs use distinct icons.
- **Reproduction Steps:**
  1. Open `#skills` in a browser.
  2. Inspect the left and right edges of both marquee rows in Light Mode.
  3. Switch to Dark Mode and inspect card contrast and top-edge highlight.
  4. Compare the icons for HTML5/CSS3 and CORS/Auth & Authz.

## 4. Root Cause Analysis
- **Location:** `client/src/styles/global.css`, `.skills-marquee` and `.skills-logo-card`; `client/src/components/TechLogos.jsx`, `TECH_SVG_MAP`; `client/src/sections/Skills.jsx`, `SkillMarqueeRow`.
- **Why It Happens:** The current `.skills-marquee` mask uses nonzero stops of `transparent, black 12%, black 88%, transparent`, rather than the requested explicit `transparent 0% / black 10% / black 90% / transparent 100%`. Card backgrounds currently rely on `color-mix()` of `--bg-elevated` and transparency instead of explicit theme-aware surfaces, and icon styles rely on current text color plus a registry that currently maps HTML5 to `Code2`, CSS3 to a shield, CORS to `Globe`, and Auth & Authz to `ShieldCheck`. The duplicate-pair requirement is already partly met in code, but should be protected by focused rendering assertions and the implementation must ensure no visual icon ambiguity remains.

## 5. Surgical Fix Plan & Scope Boundaries
### In Scope (Files & Changes)
- `client/src/styles/global.css`: Apply the exact 0/10/90/100 alpha mask with both standard and WebKit properties, remove any future or existing edge-overlay artifacts, and use centralized theme-aware card, border, text, shadow, icon, and amber-highlight tokens.
- `client/src/components/TechLogos.jsx`: Verify and, if needed, finalize distinct icon mappings for HTML5/CSS3 and CORS/Auth & Authz.
- `client/src/test/skills.test.jsx`: Add assertions for mask declarations or DOM/CSS behavior and distinct icon rendering, plus maintain the existing Light/Dark and marquee regressions.

### Out of Scope
- No changes to the approved six-category Skills data contract.
- No changes to unrelated sections, project cards, journey, contact, or database behavior.
- No migration to Tailwind utility classes; this app uses centralized CSS variables and modular CSS.

## 6. Regression Test Plan & Verification Criteria
- [ ] `.skills-marquee` uses the exact alpha mask stops in both standard and WebKit properties.
- [ ] No edge overlay gradient elements or gray/black bars cover Skills cards.
- [ ] Light Mode cards have a white/elevated surface, subtle border, dark text, and restrained shadow.
- [ ] Dark Mode cards use a subdued dark surface, subtle border, light text, and amber top glow/icon accent.
- [ ] HTML5 and CSS3 render visually distinct icons.
- [ ] CORS and Auth & Authz render visually distinct icons.
- [ ] Existing Skills marquee labels, duplication, accessibility regions, and responsive behavior remain passing.
- [ ] Focused Vitest suite and production build pass with no regressions.

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
