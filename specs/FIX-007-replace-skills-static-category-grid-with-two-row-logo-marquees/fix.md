---
artifact: fix
status: approved
version: 2
updated_at: '2026-12-17T13:45:36Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
  database: 0f90f42765356e5fb6107aa2910e07d2de7d04c208846a784cce57c53d2983d0
  design: 7ddc483417829cd56a29de0fdb3c028f1059052d5a8cb9e4fecdb41973a0cfe1
---

# Bug Fix: FIX-007 - Replace Skills static category grid with two-row logo marquees

## 1. Traceability & Context Links
- **Fix ID:** `FIX-007`
- **Related Spec / Feature:** `P2-S2` Tech Stack (Skills) and `FIX-005` category contract
- **Affected Invariants:** `docs/context/project-context.md` Section 4.2; `docs/design/design-system.md` Tech Stack and Motion & Micro-Interactions sections; `client/src/sections/Skills.jsx`; partner marquee patterns in `client/src/sections/Partners.jsx`

## 2. Verbatim Raw Bug Report
> "Refactor the `#skills` section (`[ 02 // STACK ] Tech Stack`) to replace the static category cards/lists with a sleek, 2-row infinite horizontal logo carousel (marquee), matching the exact visual style of the `#partners` carousel (dark rounded cards, subtle amber/gold top-edge glow, and left/right fade masks).
>
> ### Scope
> - `#skills` content area (replace the `CORE STACK` and `TOOLING & DESIGN` category boxes/lists with a 2-row marquee)
> - Preserve the section eyebrow (`[ 02 // STACK ]`), heading (`Tech Stack`), and subtitle (`Technologies and tools I use to design, build, and ship full-stack web applications.`).
>
> ### Requirements
>
> 1. **2-Row Opposite-Direction Marquee Layout**
>    - **Row 1 (Core Stack - scrolls left):** `HTML5`, `CSS3`, `JavaScript`, `React`, `Responsive Web Design`, `Node.js`, `Express.js`, `REST API`, `PostgreSQL`, `Prisma ORM`.
>    - **Row 2 (Security, Tooling & Design - scrolls right):** `JWT`, `Argon2`, `CORS`, `Auth & Authz`, `Git`, `GitHub`, `VS Code`, `Postman`, `Figma`, `UI/UX Design`.
>    - Duplicate each row's items seamlessly so the horizontal loop never shows a gap.
>    - Apply a CSS linear-gradient fade mask on both the left and right edges (`mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent)`).
>    - Pause animation on hover (`hover:[animation-play-state:paused]`) and respect `prefers-reduced-motion: reduce`.
>
> 2. **Card Styling (Matching the `#partners` Carousel)**
>    - Use compact, uniform cards: `w-[150px] sm:w-[170px] h-[105px] shrink-0 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex flex-col items-center justify-center gap-2 relative overflow-hidden`.
>    - Add the subtle amber/gold top-edge accent glow: a `1px` top bar using `bg-gradient-to-r from-transparent via-amber-400/40 to-transparent`.
>    - Display a crisp tech icon/logo on top (`w-7 h-7` or `text-2xl`, using Devicon/Simple Icons/Lucide or clean brand colors) and a short label below (`text-sm font-medium text-zinc-200 whitespace-nowrap`).
>    - Add a subtle hover state (`hover:border-amber-400/50 hover:-translate-y-0.5 transition-all duration-300`).
>
> 3. **Vertical Spacing & Cleanliness**
>    - Stack the two rows with a clean gap (`space-y-4` or `gap-4`).
>    - Add a subtle optional micro-label above each row if helpful (e.g., `CORE STACK` and `SECURITY, TOOLING & DESIGN` in `text-[11px] uppercase tracking-widest text-zinc-500`).
>    - Remove the old multi-column static grid markup and any unused layout classes.
>
> ### Verification Checklist
> - [ ] Static category boxes are replaced by a smooth 2-row infinite horizontal marquee.
> - [ ] Row 1 (Core Stack) scrolls left; Row 2 (Security, Tooling & Design) scrolls right.
> - [ ] All existing skills/tools are preserved with matching icons and concise labels.
> - [ ] Card styling matches the `#partners` carousel (dark rounded cards, amber top-edge glow, edge fade mask).
> - [ ] Animation pauses on hover and respects `prefers-reduced-motion`."

## 3. Symptom & Reproduction
- **Observed Behavior:** `#skills` renders six static category articles and technology-list grids from `SKILL_CATEGORIES`, even though the approved requested presentation is a two-row infinite logo marquee.
- **Expected Behavior:** The section retains its established eyebrow, H2 heading, and subtitle, while the content region displays duplicated Core Stack and Security/Tooling/Design rows with opposite marquee directions, matching partner-card visuals and reduced-motion behavior.
- **Reproduction Steps:**
  1. Open the portfolio and scroll to `#skills`.
  2. Observe the static six-card category grid.
  3. Compare it with the infinite horizontal partner marquee.

## 4. Root Cause Analysis
- **Location:**
  - `client/src/sections/Skills.jsx`: renders `SKILL_CATEGORIES` as six `<article>` category cards and named technology `<ul>` elements.
  - `client/src/styles/global.css`: defines `.skills-grid`, `.skill-card`, and `.skill-badge` static-grid styles.
  - `client/src/test/skills.test.jsx`: currently asserts the static P2-S2/SIX-category contract, so it must be updated to assert the requested marquee contract.
  - `client/src/sections/Partners.jsx` and `client/src/styles/global.css`: provide the established partner marquee structure and edge-mask patterns to reuse.
- **Why It Happens:** The Skills implementation and test suite enforce the restored static category contract from FIX-005, while this request intentionally replaces that presentation with a two-row logo carousel. The underlying `SKILL_CATEGORIES` data remains valid, but its presentation surface needs to change and the concise labels requested for REST API, Auth & Authz, and the other supplied names must be mapped deliberately without deleting underlying technology coverage.

## 5. Surgical Fix Plan & Scope Boundaries
### In Scope (Files & Changes)
- `client/src/sections/Skills.jsx`: Replace static category article markup with two duplicated marquee row groups, preserve SectionTitle copy, and render each requested item with `TechLogo`/Lucide-compatible icons.
- `client/src/styles/global.css`: Add scoped Skills marquee rows/tracks/groups/cards, fade masks, opposite-direction keyframes, hover pause, top-edge glow, and reduced-motion handling.
- `client/src/test/skills.test.jsx`: Update focused assertions for the two-row marquee, exact visible technology set, duplicated row groups, directions, and reduced-motion-compatible markup/classes.
- `client/src/styles/responsive.css`: Remove or replace Skills grid rules only if they remain responsible for static layout behavior.

### Out of Scope
- Changing unrelated sections, partner marquee behavior, project filtering, or navigation.
- Adding dependencies for marquee animation or inventing new technologies beyond the supplied 20 names.
- Rewriting `SKILL_CATEGORIES` data solely to alter the visual presentation.
- Changing the historical FIX-005 implementation evidence or deleting the verified FIX-005 record.

## 6. Regression Test Plan & Verification Criteria
- [ ] `#skills` keeps `[ 02 // STACK ]`, `Tech Stack`, and the exact subtitle.
- [ ] Core Stack contains the 10 requested technologies and scrolls left.
- [ ] Security, Tooling & Design contains the 10 requested technologies and scrolls right.
- [ ] Each marquee row renders an original and duplicate group with no duplicate-item accessibility noise.
- [ ] Cards use the requested compact dimensions, dark surface, border, top-edge glow, fade mask, and hover lift/border behavior.
- [ ] Hover pauses the row animation and `prefers-reduced-motion: reduce` disables animation.
- [ ] Focused Skills tests pass, followed by the full test suite and production build.

## 7. Open Questions & Ambiguities
None — the item is fully specified: the static category grid is to be replaced, all 20 supplied items are preserved, and the partner marquee provides the visual implementation pattern.
