---
name: agentic-roadmap
description: Phase 5 — Analyze project context and database design to generate a dependency-ordered roadmap (roadmap.yaml + ROADMAP.md).
argument_hint: "[optional re-plan note]"
phase: 5
---

# Phase 5 — Development Roadmap Generation & Progress Tracking

Adopt the **System Planner** role (`.agentic/core/agents/system-planner.md`).

## Startup Gate
1. Run `atool check --phase roadmap --json`.
2. If exit code is `2` (unapproved prerequisite or upstream drift), pause, report the exact findings, and obtain explicit developer confirmation before proceeding.
3. Automatically read:
   - `docs/context/project-context.md`
   - `docs/database/erd.md` and `docs/database/architecture.md` (unless `not-applicable`)
   - `docs/design/design-system.md` and `docs/design/tokens.json` (unless `not-applicable`)
   - `.agentic/memory/decisions.md` and `.agentic/config.yaml`

## Dependency-Driven Sequencing
Do **not** blindly copy feature order from `project-context.md`. Sequence phases and specifications by:
- Core project foundations and shared infrastructure first.
- Database schema/data-layer dependencies before dependent business workflows.
- Business priority and incremental end-to-end vertical value slices.
- Technical complexity and early risk burn-down.

Keep every specification **small, cohesive, and independently verifiable**—never put an entire phase into one monolithic specification.

## Generate `docs/roadmap/roadmap.yaml` & Render `ROADMAP.md`
1. Follow `.agentic/core/templates/roadmap.yaml`.
2. Give every phase an `id` (`PHASE-1`, `PHASE-2`, ...), `title`, `milestone`, and `specs` list.
3. Give every specification:
   - Unique `id` (e.g., `P1-S1`, `P1-S2`) and URL-safe `slug`
   - `title`, `objective`, `scope`, `deliverables`
   - `requirements` (traceability references back to `project-context.md`)
   - `depends_on` (exact spec IDs; must form an acyclic DAG)
   - `acceptance_criteria` (concrete, objectively verifiable statements)
   - `status: PLANNED` (if updating an existing roadmap, **preserve** all `IMPLEMENTED`, `IN PROGRESS`, `BLOCKED`, and `SUPERSEDED` statuses and history—never silently delete completed or invalidated specs; use `atool roadmap supersede` instead)
4. Run deterministic validation and rendering:
   ```bash
   atool roadmap validate
   atool roadmap render
   ```
   Fix any validation or dependency-cycle errors immediately.

## Explicit Approval Gate
- Present the generated roadmap phases, specification breakdown, dependency graph, and risks for developer review.
- Only after explicit developer confirmation, run:
  ```bash
  atool approve roadmap
  atool roadmap render
  ```
- Remind the developer to begin Phase 6 one specification at a time with `/agentic-spec`. Never start implementing automatically.
