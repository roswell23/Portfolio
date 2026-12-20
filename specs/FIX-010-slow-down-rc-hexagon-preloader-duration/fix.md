---
artifact: fix
status: approved
version: 2
updated_at: '2026-12-20T08:32:21Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
  database: 0f90f42765356e5fb6107aa2910e07d2de7d04c208846a784cce57c53d2983d0
  design: 7ddc483417829cd56a29de0fdb3c028f1059052d5a8cb9e4fecdb41973a0cfe1
---

# Bug Fix: FIX-010 — Slow down RC hexagon preloader duration

## 1. Traceability & Context Links
- **Fix ID:** `FIX-010`
- **Related Spec / Feature:** `FEAT-006` (Initial RC Hexagon Preloader)
- **Affected Invariants:** `client/src/components/Preloader.jsx` (`PRELOADER_DISPLAY_MS`, `PRELOADER_FADE_MS`), `client/src/styles/global.css` (`.preloader-hexagon-trace`, `.preloader`), `prefers-reduced-motion` bypass, session-once playback via `sessionStorage`

## 2. Verbatim Raw Bug Report
> `/agentic-fix can you more slower the preloader make it 10 sec or anything in good`

## 3. Symptom & Reproduction
- **Observed Behavior:** On first visit in a browser session, the RC hexagon preloader plays for `1000ms` (`1s`) with a `1s` single-pass SVG hexagon trace animation and then fades out over `300ms`. The user feels this finishes too quickly.
- **Expected Behavior:** The preloader displays for `2500ms` (`2.5s`) with a continuously looping SVG hexagon border trace animation (`1.25s` per loop, completing 2 smooth loops during the `2.5s` window), then fades out over `300ms` (`var(--duration-card)`).
- **Reproduction Steps:**
  1. Clear `sessionStorage` key `portfolio_preloader_seen` (or open a new incognito/private tab).
  2. Load the portfolio site with `prefers-reduced-motion: no-preference`.
  3. Observe the RC hexagon preloader completes its single trace and begins fading out after `1000ms`.

## 4. Root Cause Analysis
- **Location:**
  - `client/src/components/Preloader.jsx` lines `4–5`, `42–65` (`PRELOADER_DISPLAY_MS = 1000`, `PRELOADER_FADE_MS = 300`, `setTimeout` scheduling for `isFading` and unmount)
  - `client/src/styles/global.css` line `2300` (`.preloader-hexagon-trace` uses `animation: preloader-trace 1s var(--ease-out) forwards;`)
  - `client/src/test/Preloader.test.jsx` line `50` (hardcodes test description `'fades out after 1000ms and unmounts after the 300ms fade transition'`)
- **Why It Happens:** The JavaScript display timer (`PRELOADER_DISPLAY_MS = 1000`) and CSS stroke-trace animation (`1s forwards`) are both hardcoded for a brief 1-second single pass.

## 5. Surgical Fix Plan & Scope Boundaries
### In Scope (Files & Changes)
- `client/src/components/Preloader.jsx`:
  - Update `PRELOADER_DISPLAY_MS` from `1000` to `2500`.
  - Keep `PRELOADER_FADE_MS = 300`.
  - Update the JSDoc comment to document `2.5s` display with a `300ms` fade-out and looping border trace.
- `client/src/styles/global.css`:
  - Update `.preloader-hexagon-trace` from `animation: preloader-trace 1s var(--ease-out) forwards;` to `animation: preloader-trace 1.25s var(--ease-out) infinite;`.
  - Keep `.preloader` fade transition on `var(--duration-card)` (`300ms`).
- `client/src/test/Preloader.test.jsx`:
  - Update the timing test description/assertions to verify `PRELOADER_DISPLAY_MS` is `2500` and `PRELOADER_FADE_MS` is `300`, fading after `2500ms` and unmounting after `300ms`.

### Out of Scope
- No changes to `sessionStorage` once-per-session behavior or `prefers-reduced-motion: reduce` skip behavior.
- No unrelated UI, layout, or Contact/Supabase changes.

## 6. Regression Test Plan & Verification Criteria
- [ ] `PRELOADER_DISPLAY_MS === 2500` and `PRELOADER_FADE_MS === 300` in `client/src/components/Preloader.jsx`.
- [ ] Preloader remains visible for `2500ms` before adding `.is-fading` and unmounts after the `300ms` fade duration.
- [ ] CSS `.preloader-hexagon-trace` loops continuously (`animation: preloader-trace 1.25s var(--ease-out) infinite;`).
- [ ] `sessionStorage` once-per-session playback and `prefers-reduced-motion: reduce` skip remain intact.
- [ ] `client/src/test/Preloader.test.jsx` updated and passing, and build passes with no new regressions.

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
