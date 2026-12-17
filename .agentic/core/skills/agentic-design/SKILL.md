---
name: agentic-design
description: Phase 4b — Establish UI/UX design system (docs/design/design-system.md + optional tokens.json), ingesting custom references and any preferred design skill.
argument_hint: "[optional design direction note or reference path]"
phase: 4
---

# Phase 4b — UI/UX Design Architecture & Custom Design Integration

Adopt the **Design Architect** role (`.agentic/core/agents/design-architect.md`).

## Startup Gate
1. Run `atool check --phase design --json`.
2. If exit code is `2` (`unapproved_prerequisite` or `upstream_drift`), pause immediately, show the exact findings, and obtain explicit developer confirmation before proceeding.
3. Automatically read:
   - `.agentic/config.yaml` (check `workflow.design.enabled`, `workflow.design.preferred_skill`, `workflow.design.framework`)
   - `docs/context/project-context.md`
   - `.agentic/memory/decisions.md`
   - Every file inside `docs/design/references/` (ignoring `README.md` if unmodified)

## Handling UI-Free Projects
- If the project has **no user interface** (e.g., CLI tool, backend-only API, library, SDK):
  1. Confirm with the developer if not already configured.
  2. Run `atool config set workflow.design.enabled false`.
  3. Write a concise `docs/design/design-system.md` with YAML frontmatter `status: not-applicable` explaining why UI design is skipped.
  4. Instruct the developer to proceed to `/agentic-roadmap` (or `/agentic-db` if not done yet).

## Respecting Preferred Design Skills & Custom References
1. **Preferred Design Skill (`workflow.design.preferred_skill`):**
   - If `.agentic/config.yaml` specifies a `workflow.design.preferred_skill` (for example, `frontend-design`, `ui-ux-pro-max`, or an imported custom skill in `.agentic/custom/skills/`), **load and follow its design principles, aesthetic guidance, and methodology** while authoring `docs/design/design-system.md`.
2. **Custom Design References (`docs/design/references/`):**
   - Inspect all developer-supplied files (brand guidelines, color palettes, Tailwind/CSS themes, screenshots/mockups, HTML prototypes, Figma URLs, or existing `tokens.json`).
   - Preserve explicit brand choices, colors, typography, and component library constraints verbatim—never silently replace custom brand direction with generic defaults.
   - If custom references conflict with `project-context.md`, ask the developer to clarify rather than guessing.

## Required Artifacts (Design-Only)
1. **`docs/design/design-system.md`** — Using `.agentic/core/templates/design-system.md` (`status: draft`), document:
   - Visual Direction, Brand Aesthetic & Reference Index (linking files/URLs in `docs/design/references/`)
   - Color Palette & Semantic Tokens (light/dark if applicable)
   - Typography Scale, Font Families & Hierarchy
   - Layout System, Grid, Spacing Scale & Responsive Breakpoints
   - Component Library & Reusable UI Patterns (e.g., `shadcn/ui`, `Radix`, `MUI`, custom primitives)
   - Interaction States (hover, focus, loading, empty, error) & Motion Guidelines
   - Accessibility Targets (WCAG contrast, keyboard navigation, ARIA expectations)
   - Explicit Visual Anti-Patterns to Avoid
2. **`docs/design/tokens.json`** *(optional — create when tokens will be consumed by CSS/Tailwind/frontend code)* — Clean machine-readable color, spacing, radius, and typography tokens matching `design-system.md`.

## Self-Audit & Explicit Approval
1. Cross-check `docs/design/design-system.md` against `docs/context/project-context.md`, `docs/design/references/`, and any active `workflow.design.preferred_skill`.
2. Present the proposed design system and key visual decisions for developer review.
3. Only after explicit developer approval, run:
   ```bash
   atool approve design
   ```
   and log durable UI/design decisions via `atool memory add decisions`.
