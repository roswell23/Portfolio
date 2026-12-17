---
name: agentic-migrate
description: Brownfield Onboarding — Scan an existing codebase and legacy docs, reconcile code-first truth, and draft aligned SDD artifacts and a baseline roadmap for review.
argument_hint: "[optional legacy doc path(s), e.g., context/project.md or PRD.md]"
phase: 1
---

# Brownfield Project Migration — Existing Codebase to Structured SDD

Adopt the **Requirements Analyst** (`.agentic/core/agents/requirements-analyst.md`) and **System Planner** (`.agentic/core/agents/system-planner.md`) roles.

Use this skill when onboarding an **already-existing (brownfield) repository** or migrating legacy project documentation into `agentic-tooling`'s structured SDD layout without losing existing code, docs, or history.

## Strict Guardrails
- **Non-destructive only:** Never delete or overwrite original legacy documentation or application source code.
- **Code-first ground truth:** Treat the actual codebase, manifests, schemas, and passing tests as ground truth for already-shipped behavior. Never copy stale claims from legacy docs blindly.
- **Surface every discrepancy:** Every conflict or gap between legacy docs and the real codebase MUST be listed explicitly as unchecked `- [ ]` items under `## 8. Open Questions & Ambiguities` in `docs/context/project-context.md`.
- **Never auto-approve:** Leave all generated SDD artifacts at `status: draft` until the developer reviews/grills and explicitly approves them.

## Mandatory Steps

1. **Deterministic Repo Scan & Legacy Snapshot:**
   - Run `atool migrate --json` (pass `--from <path>` for every legacy context/PRD/spec file provided by the developer or high-signal legacy context files discovered under `context/`, `PRD*.md`, `SPEC*.md`).
   - Verify `.agentic/config.yaml`, `.agentic/core/`, and enabled agent adapters are initialized and synced cleanly without overwriting existing root instructions outside `<!-- ATOOL:BEGIN/END -->` markers.

2. **Code-First Discovery & Reconciliation:**
   - Read the verbatim snapshotted legacy context in `docs/context/raw-requirements.md`, key discovered docs (`README.md`, legacy guides/PRDs), and inspect the actual codebase:
     - Package manifests, entrypoints, core source modules, and test suite.
     - Database schemas/ORM models/migrations (if `workflow.database.enabled: true`).
     - UI components/styling/design tokens (if `workflow.design.enabled: true`).
     - Legacy AI configs (`.cursorrules`, `.windsurfrules`, existing `CLAUDE.md` / `AGENTS.md`).
   - Build a clear reconciliation list comparing **Legacy Docs vs. Verified Codebase**.

3. **Draft Aligned Canonical SDD Artifacts (`status: draft`):**
   - **`docs/context/project-context.md`** (follow `.agentic/core/templates/project-context.md`, `status: draft`, `version: 1`):
     - Document true vision, problem statement, target users, implemented + planned features, actual tech stack & architectural constraints, interfaces, and non-functional requirements.
     - Under `## 8. Open Questions & Ambiguities`, list every unresolved legacy-vs-code discrepancy or open product decision as `- [ ] ...` checkboxes.
   - **`docs/architecture/overview.md`:**
     - Document actual repository layout, key modules, runtime boundaries, and verification commands.
   - **Phase 4a (Database) & Phase 4b (Design):**
     - If `workflow.database.enabled` is `true`, draft `docs/database/erd.md` and `docs/database/architecture.md` (`status: draft`) from the actual existing schema/models. If `false`, leave `not-applicable`.
     - If `workflow.design.enabled` is `true`, draft `docs/design/design-system.md` (`status: draft`) from existing UI tokens/components. If `false`, leave `not-applicable`.
   - **Seed `.agentic/memory/`:**
     - Record durable, verified conventions (`conventions.md`), architectural decisions (`decisions.md`), domain terms (`glossary.md`), and known gotchas (`lessons-learned.md`) via `atool memory add` or structured entries.

4. **Draft Baseline `docs/roadmap/roadmap.yaml` & Render `ROADMAP.md`:**
   - Follow `.agentic/core/templates/roadmap.yaml` (`status: draft`, `version: 1`).
   - Represent **already-shipped capabilities** in baseline phase(s) with:
     - `status: IMPLEMENTED`
     - `origin: baseline`
     - `evidence:` list citing real source files and test suites that prove the capability exists (no fake retroactive `specs/*/verification.md` needed).
   - Represent **unimplemented backlog / upcoming enhancements** in subsequent phase(s) with `status: PLANNED`.
   - Validate and render deterministically:
     ```bash
     atool roadmap validate
     atool roadmap render
     ```

5. **Report Legacy AI Config Follow-Ups:**
   - If `atool migrate --json` detected legacy AI rule files (e.g., `.cursorrules`, `.windsurfrules`), summarize which durable rules should be imported into `.agentic/custom/rules/` and synced with `atool sync`.

6. **Explicit Human Review & Approval Handoff:**
   - Present a concise **Migration Discrepancy & Alignment Summary** showing:
     - What was snapshotted into `docs/context/raw-requirements.md`
     - Key discrepancies found between legacy docs and the actual codebase
     - Baseline `IMPLEMENTED` phases vs. `PLANNED` phases in `docs/roadmap/ROADMAP.md`
     - Remaining open questions to resolve
   - Instruct the developer to run `/agentic-grill` (to resolve open questions and approve `project-context`) and explicitly approve the baseline artifacts (`atool approve project-context`, plus `database`/`design` if enabled, and `atool approve roadmap`). Once approved, the project is immediately ready for Day-2 `/agentic-feature` and `/agentic-fix`.
