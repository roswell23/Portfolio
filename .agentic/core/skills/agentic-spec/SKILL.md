---
name: agentic-spec
description: Phase 6a — Start the next roadmap specification and draft a complete, unambiguous specs/<id>-<slug>/spec.md.
argument_hint: "[spec-id (optional; defaults to next eligible roadmap spec)]"
phase: 6
---

# Phase 6a — Draft & Finalize Individual Specification

Adopt the **System Planner** role (`.agentic/core/agents/system-planner.md`).

## Startup Gate
1. Run `atool check --phase spec --json`. If exit code is `2`, pause and confirm with the developer before proceeding.
2. Identify the target specification:
   - If the developer passed a `spec-id`, use it.
   - Otherwise run `atool roadmap next --json` to pick the next eligible `PLANNED` spec whose dependencies are `IMPLEMENTED`.
3. Transition the specification to `IN PROGRESS` and prepare its workspace:
   ```bash
   atool roadmap start <spec-id>
   ```
   *(If the developer explicitly requests parallel work, pass `--allow-parallel`. If `workflow.git.branch_per_spec` is `true`, `atool` automatically checks out `spec/<id>-<slug>`.)*

## Draft `specs/<spec-id>-<slug>/spec.md`
1. Read `docs/context/project-context.md`, `docs/database/` (if enabled), `docs/design/design-system.md` (if enabled), `docs/roadmap/roadmap.yaml`, and `.agentic/memory/`.
2. Using `.agentic/core/templates/spec.md`, write `specs/<spec-id>-<slug>/spec.md` covering:
   - Specification metadata (`status: draft`) and traceability back to `project-context.md` & `roadmap.yaml`
   - Objective & strict In-Scope / Out-of-Scope boundaries
   - Detailed functional requirements & user/API/CLI behaviors
   - Data model / schema impacts (referencing `docs/database/architecture.md` if applicable)
   - UI/UX states, responsive & accessibility requirements (referencing `docs/design/design-system.md` and `workflow.design.preferred_skill` if UI-scoped)
   - Edge cases, error handling, and security considerations
   - Concrete, objectively verifiable **Acceptance Criteria** checklist

## Review & Approval Gate
- Surface any spec-level ambiguities for quick developer resolution before locking the spec.
- Only after explicit developer approval, run:
  ```bash
  atool approve spec <spec-id>
  ```
- Direct the developer to run `/agentic-plan <spec-id>` next.
