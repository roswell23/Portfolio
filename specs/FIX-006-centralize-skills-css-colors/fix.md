---
artifact: fix
status: approved
version: 2
updated_at: '2026-12-17T14:14:59Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
  database: 0f90f42765356e5fb6107aa2910e07d2de7d04c208846a784cce57c53d2983d0
  design: 7ddc483417829cd56a29de0fdb3c028f1059052d5a8cb9e4fecdb41973a0cfe1
---

# Bug Fix: FIX-006 - Centralize Skills CSS colors

## 1. Traceability & Context Links
- **Fix ID:** `FIX-006`
- **Related Spec / Feature:** `P2-S2`, `FIX-007`
- **Affected Invariants:** `docs/context/project-context.md` Section 4.1 (centralized theme variables); `docs/design/design-system.md` Section 9 (No Hardcoded Colors)

## 2. Verbatim Raw Bug Report
> Remove hardcoded hex and rgb values from global.css and use centralized variables.css design tokens

## 3. Symptom & Reproduction
- **Observed Behavior:** The roadmap objective identifies Skills CSS maintenance risk from component color literals in `global.css`.
- **Expected Behavior:** Application styles, including the Skills marquee styles, should reference semantic variables from `client/src/styles/variables.css` in both themes. No hex or `rgb()`/`rgba()` literals should be added to `global.css` or `responsive.css`.
- **Reproduction Steps:**
  1. Inspect `client/src/styles/global.css` and `client/src/styles/responsive.css` for hex or `rgb()`/`rgba()` literals.
  2. Compare the Skills selectors in `client/src/styles/global.css` with the semantic tokens in `client/src/styles/variables.css`.

## 4. Root Cause Analysis
- **Location:** `client/src/styles/global.css`, `client/src/styles/responsive.css`, and `client/src/styles/variables.css`.
- **Why It Happens:** This fix is currently represented only as a planned roadmap objective. In the current source state, the literal-color scan finds no hardcoded hex or `rgba()` values in `global.css` or `responsive.css`; `variables.css` is the stylesheet that owns the literal dark/light palette values. The Skills marquee block uses `var(--border-subtle)`, `var(--bg-elevated)`, `var(--accent-primary)`, `var(--text-secondary)`, `var(--text-primary)`, and other centralized variables.
- **Root-Cause Status:** The original implementation defect is not reproduced in the current branch state. The remaining risk is regression: future Skills or responsive CSS edits could introduce literals without a focused guard.

## 5. Surgical Fix Plan & Scope Boundaries
### In Scope (Files & Changes)
- `client/src/test/skills.test.jsx`: Add or strengthen a read-only stylesheet regression assertion that rejects hex and `rgb()`/`rgba()` literals in `global.css` and `responsive.css`, if the existing test setup can safely inspect source files.
- `client/src/styles/global.css` and `client/src/styles/responsive.css`: Make no source changes unless implementation verification discovers remaining literal color values outside the current scan.
- `client/src/styles/variables.css`: Add only a narrowly named Skills token if verification proves a Skills value lacks an existing semantic token.

### Out of Scope
- Recoloring the Skills marquee or changing theme appearance.
- Reworking unrelated section styles or centralized palette values.
- Replacing approved text, logos, animation behavior, or accessibility markup.

## 6. Regression Test Plan & Verification Criteria
- [ ] No hex or `rgb()`/`rgba()` literals exist in `client/src/styles/global.css` or `client/src/styles/responsive.css`
- [ ] Every Skills visual property uses an existing semantic token or standard CSS construct with no literal palette value
- [ ] The Skills regression test suite passes in dark/light data-theme contexts
- [ ] Existing Vitest, lint/typecheck, and Vite build checks pass with no regressions

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
