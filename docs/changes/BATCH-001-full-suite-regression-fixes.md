---
artifact: batch
status: approved
version: 2
updated_at: '2026-12-17T13:18:28Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
  database: 0f90f42765356e5fb6107aa2910e07d2de7d04c208846a784cce57c53d2983d0
  design: 7ddc483417829cd56a29de0fdb3c028f1059052d5a8cb9e4fecdb41973a0cfe1
---

# Batch Change Intake: BATCH-001 — Full-Suite Regression Fixes

## 1. Verbatim Raw Request
> "what other failures"

> "The user explicitly invoked the "/agentic-fix" skill. Follow its instructions now."

> "the other 4 failed make fix right now"

## 2. Context Impact Scan
- **Project Context Alignment:** The Skills defect conflicts with Project Context Section 4.2, which requires six confirmed technology categories, and P2-S2, which requires all approved technologies to render with a responsive grid.
- **Database Impact:** None.
- **Design / UI Impact:** The Skills section must restore the approved category-card structure and six category headings while preserving existing light/dark design tokens. The color-audit defect requires all project styles outside `variables.css` to use centralized CSS custom properties.
- **Related Specs & Code:**
  - `client/src/sections/Skills.jsx`
  - `client/src/data/skills.js`
  - `client/src/test/skills.test.jsx`
  - `client/src/styles/global.css`
  - `client/src/test/seo-a11y-build.test.jsx`
  - `specs/P2-S2-skills-tech-stack/spec.md`

### Verified Root-Cause Grouping
- **Group 1 — Skills contract regression:** `Skills.jsx` ignores `SKILL_CATEGORIES` and instead renders `SKILL_ROWS` as two marquees. This removes category cards and heading semantics, so all three Skills test failures share this implementation mismatch.
- **Group 2 — Centralized-token regression:** The Skills marquee CSS in `global.css` introduced 15 hardcoded hex or `rgb()` values and `rgb()` shadow/gradient values. The SEO/a11y audit rejects these because colors outside `variables.css` violate the design invariant.

## 3. Proposed Breakdown & Ordering
- **Target Phase:** `FIXES`

| Order | Kind | Proposed Title | Depends On | Objective & Key Criteria |
|---:|---|---|---|---|
| 1 | `fix` | Restore approved Skills category rendering | None | Render all six `SKILL_CATEGORIES` from `skills.js`, preserve category H3 headings and accessible technology lists, support empty-category fallback, and integrate cleanly in `App.jsx`. |
| 2 | `fix` | Centralize Skills marquee and card colors | None | Replace every hardcoded hex/RGB color in `global.css` with existing `variables.css` tokens or named semantic tokens; preserve light/dark, hover, border, and shadow behavior. |

The proposed fixes are independent and may be implemented by two `FIX-*` items.

## 4. Surgical Upstream Doc Deltas
- None expected. The fixes restore existing approved Project Context, P2-S2, and design-system requirements rather than changing requirements.

## 5. Open Questions & Ambiguities
None — all reproduced failures and verified root causes are unambiguous. The approved Skills contract is the six category cards, and the approved design contract prohibits hardcoded colors outside `variables.css`.
