---
name: agentic-plan
description: Phase 6b — Create the technical implementation plan (plan.md) and ordered task checklist (tasks.md) for an approved specification.
argument_hint: "[spec-id]"
phase: 6
---

# Phase 6b — Technical Implementation Plan & Task Breakdown

Adopt the **System Planner** role (`.agentic/core/agents/system-planner.md`).

## Startup Gate
1. Identify `<spec-id>` from the argument or the current `IN PROGRESS` spec in `docs/roadmap/roadmap.yaml`.
2. Run:
   ```bash
   atool check --phase plan --spec <spec-id> --json
   ```
   - If exit code is `2` (unapproved `spec.md`, unresolved `## Open Questions & Ambiguities`, or upstream drift), **stop**, report exact findings, and direct the developer to run `/agentic-grill <spec-id>` (or resolve drift) before planning.
3. Inspect `specs/<spec-id>-<slug>/spec.md`, `docs/context/project-context.md`, `docs/database/architecture.md` (if enabled), `docs/design/design-system.md` & `docs/design/tokens.json` (if enabled), `.agentic/config.yaml` (check `workflow.design.preferred_skill`), `.agentic/memory/conventions.md`, and the existing repository codebase.

## Generate `plan.md` and `tasks.md`
1. Using `.agentic/core/templates/plan.md`, write `specs/<spec-id>-<slug>/plan.md` specifying:
   - Architectural approach & module boundaries
   - Exact files to create, modify, or delete
   - Database migrations / ORM / schema changes (if applicable)
   - UI component structure, token usage, and preferred design skill alignment (if UI-scoped)
   - API/CLI contracts, error handling, and backward-compatibility notes
   - Automated test plan mapping directly to each acceptance criterion in `spec.md`
2. Using `.agentic/core/templates/tasks.md`, write `specs/<spec-id>-<slug>/tasks.md` as a small, dependency-ordered `- [ ]` checklist where each task is crisp and verifiable.

## Review Gate
- Present the plan and task breakdown to the developer for review/adjustments.
- Do not begin writing application code until the developer approves or invokes `/agentic-implement <spec-id>`.
