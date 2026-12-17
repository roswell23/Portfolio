---
artifact: fix
status: approved
version: 3
updated_at: '2026-12-17T13:03:29Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
  database: 0f90f42765356e5fb6107aa2910e07d2de7d04c208846a784cce57c53d2983d0
  design: 7ddc483417829cd56a29de0fdb3c028f1059052d5a8cb9e4fecdb41973a0cfe1
---

# Bug Fix: FIX-004 — Refactor Projects Section and Card Layout

## 1. Traceability & Context Links
- **Fix ID:** `FIX-004`
- **Related Spec / Feature:** `P2-S3` (`specs/P2-S3-projects-showcase-filtering/spec.md`), `FEAT-001`
- **Affected Invariants:** `docs/context/project-context.md` (Section 4.2 #4 Projects, Section 4.3 Content Rules), `docs/design/design-system.md` (Obsidian & Amber tokens, 2-column grid, zero hardcoded colors outside `variables.css`)

## 2. Verbatim Raw Bug Report
> Refactor the `#projects` section to remove the category filter bar and redesign the project cards for maximum developer credibility, visual clarity, and above-the-fold CTA visibility. Keep the existing dark theme, amber/gold accent palette, and 2-column grid layout.

## 3. Symptom & Reproduction
- **Observed Behavior:**
  1. `#projects` renders a category filter bar (`.filter-bar` with `All Projects`, `Frontend`, `Full-Stack`, `Backend`, `Coming Soon`) and lead copy `"Selected web applications and frontend builds, filterable by stack."`, pushing project cards lower in the viewport.
  2. `ProjectCard` renders an extra `.project-preview-frame` bar above the screenshot (`01` / `CASE_STUDY // ...`), places a multi-tag `.project-card-meta` row with verbose highlight strings (e.g., 7 multi-item strings on `Velora`), uses `ExternalLink` instead of `ArrowUpRight`, and lacks `object-position: top` + subtle hover image zoom.
- **Expected Behavior:**
  1. Filter bar, `useState` category state, `PROJECT_CATEGORIES`, and `filterProjectsByCategory` logic are removed; subtitle reads `"Selected web applications and frontend builds."` with tighter header bottom spacing; all 3 projects render directly via `projects.map(...)`.
  2. Media container enforces `aspect-ratio: 16 / 10`, `object-fit: cover`, `object-position: top`, `overflow: hidden`, and a subtle `scale(1.02)` hover zoom (`300ms`), with no overlaid pills or extra frame above it.
  3. Card body opens with a compact eyebrow row (`01 // FULL-STACK` on the left, optional subtle `Live` status badge on the right), followed by title, concise 2-line technical description, and compact tech stack pills (max 4–5 key technologies, muted border).
  4. Cards use vertical flex (`height: 100%`) with bottom-anchored (`margin-top: auto`) side-by-side CTAs: solid amber/gold **Live Demo** (`ArrowUpRight` icon) and transparent bordered **Source Code** (`Github` icon).
- **Reproduction Steps:**
  1. Scroll to `#projects` on desktop.
  2. Observe `.filter-bar` above `.projects-grid`, `.project-preview-frame` above card images, and uneven/verbose metadata in `Velora` vs `Kapeniulit` vs `TodoFlow`.

## 4. Root Cause Analysis
- **Location:**
  - `client/src/sections/Projects.jsx` (`useState`, `.filter-bar`, `SectionTitle` lead)
  - `client/src/components/ProjectCard.jsx` (`.project-preview-frame`, `.project-card-meta`, `ExternalLink` icon, card body hierarchy)
  - `client/src/data/projects.js` (`PROJECT_CATEGORIES`, `filterProjectsByCategory`, verbose `highlights` arrays)
  - `client/src/styles/global.css` (`.filter-bar`, `.project-preview-frame`, `.project-card-media img`, `.project-card-links`)
  - `client/src/test/projects.test.jsx` (asserts filter bar, counts, and `PROJECT_CATEGORIES`)
- **Why It Happens:** The initial `P2-S3` implementation prioritized client-side category filtering and an extra `CASE_STUDY` header bar, which adds vertical clutter and pushes CTAs down when only 3 projects exist.

## 5. Surgical Fix Plan & Scope Boundaries
### In Scope (Files & Changes)
- `client/src/sections/Projects.jsx`: Remove `useState`, `PROJECT_CATEGORIES`, `filterProjectsByCategory`, `.filter-bar`, and empty-state filter fallback; update `SectionTitle` `lead` to `"Selected web applications and frontend builds."`; tighten header bottom margin; render `projects.map(...)` directly.
- `client/src/components/ProjectCard.jsx`: Remove `.project-preview-frame`; add hover-zoom media wrapper (`object-cover`, `object-top`); place compact eyebrow row (`01 // FULL-STACK` + `Live` badge only when `liveUrl` is present) above `<h3>`; render concise 2-line description + compact `techStack` pills (max 4–5, muted border); anchor `Live Demo` (`ArrowUpRight`) and `Source Code` (`Github`) side-by-side at card bottom (keeping `aria-disabled="true"` when `liveUrl` or `githubUrl` is `null` for even CTA alignment).
- `client/src/data/projects.js`: Remove unused filter exports (`PROJECT_CATEGORIES`, `filterProjectsByCategory`) and update `PROJECTS` entries with concise 2-line technical descriptions and compact 4–5 item `techStack` arrays derived strictly from each project's verified stack.
- `client/src/styles/global.css` (and `client/src/styles/variables.css` if tokens needed): Remove obsolete `.filter-bar` / `.project-preview-frame` styles; update `.project-card-media img` (`object-position: top`, hover zoom `scale(1.02)`), `.project-eyebrow-row`, `.project-status-badge`, `.project-card-description` (2-line clamp/tight line-height), `.project-tech-pill` (muted border), and `.project-card-links` alignment while keeping zero hardcoded colors outside `variables.css`.
- `client/src/test/projects.test.jsx`: Update tests to verify direct rendering of `TodoFlow`, `Kapeniulit`, and `Velora`, absence of filter bar, eyebrow hierarchy, compact tech pills, and CTA alignment/attributes.

### Out of Scope
- Changing light/dark theme tokens, 2-column grid structure (`grid-template-columns: repeat(2, 1fr)` on desktop), or other portfolio sections (`#hero`, `#about`, `#skills`, `#journey`, `#contact`).
- Adding new projects or modifying backend/Supabase files.

## 6. Regression Test Plan & Verification Criteria
- [ ] Filter bar is completely removed and subtitle reads `"Selected web applications and frontend builds."`
- [ ] Zero unused `useState` / filter logic remains.
- [ ] All 3 projects (`TodoFlow`, `Kapeniulit`, `Velora`) render directly in the 2-column grid with `16:10` `object-top` media and hover zoom.
- [ ] `Live Demo` (`ArrowUpRight`) and `Source Code` (`Github`) CTAs align evenly at the bottom of every card with clear primary vs. secondary contrast.
- [ ] `npm test` and `npm run build` (including zero hardcoded colors check in `seo-a11y-build.test.jsx`) pass.

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
