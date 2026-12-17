---
name: sdd-workflow
description: Universal 6-phase Spec-Driven Development workflow rules and mandatory approval gates.
always_apply: true
---

# Spec-Driven Development (SDD) Workflow Rules

1. **Shared Project Context Is Authoritative.** All architectural, database, design, roadmap, and implementation decisions MUST align with `docs/context/project-context.md`, `docs/database/architecture.md` (when enabled), and `docs/design/design-system.md` (when enabled).
2. **Honor Preferred Design Skills.** When `workflow.design.preferred_skill` is configured in `.agentic/config.yaml`, follow that design skill's guidance alongside `docs/design/design-system.md` for all UI/UX design, planning, implementation, and verification tasks.
3. **Run Deterministic Gate Checks First.** Before starting Phases 3–6, execute `atool check --phase <phase> --json`. If exit code is `2` (unapproved prerequisite or upstream SHA-256 drift), pause, report the exact findings to the developer, and obtain explicit confirmation before proceeding.
4. **Never Auto-Approve Major Gates.** Do not run `atool approve` or `atool roadmap complete` until the developer has explicitly confirmed approval.
5. **Sequential Specification Execution (With Hotfix Bypass).** Implement one feature/roadmap specification at a time following `docs/roadmap/roadmap.yaml` dependency order (unless `workflow.roadmap.allow_parallel_specs` is enabled or `--allow-parallel` is requested). Urgent Day-2 bug fixes (`FIX-*` via `/agentic-fix`) bypass the sequential lock so they can run safely alongside an `IN PROGRESS` feature spec.
6. **No Premature Completion.** Never mark a specification `IMPLEMENTED` merely because code was written. Complete `/agentic-verify` (or the verification gate in `/agentic-feature` / `/agentic-fix`: acceptance evidence in `verification.md` + configured automated checks via `atool verify <spec-id>` + explicit developer sign-off).
7. **Day-2 Sanitize → Grill → Hard Gate → Execute.** `/agentic-feature` and `/agentic-fix` are strictly **Sanitize & Draft Only** (never edit source code). Always run `atool brief --json` and produce a sanitized `status: draft` brief (`spec.md`, `fix.md`, or `docs/changes/BATCH-NNN-*.md`) capturing verbatim raw input and explicit `## Open Questions & Ambiguities`. Resolve all open questions via `/agentic-grill <ID>` and lock approval (`atool approve spec|fix|batch <ID>`, which deterministically rejects unresolved ambiguities) before running `/agentic-plan`, `/agentic-implement`, or `/agentic-verify`.
8. **Preserve Developer Customizations.** Never overwrite `.agentic/custom/`, `docs/context/raw-requirements.md`, or `docs/design/references/`. Record durable architectural decisions and bug-fix lessons in `.agentic/memory/` via `atool memory add`.
9. **Brownfield Migration Discipline.** When onboarding an existing repository via `atool migrate` and `/agentic-migrate`, treat the verified codebase as ground truth for shipped behavior, preserve legacy docs non-destructively in `docs/context/raw-requirements.md`, mark already-shipped roadmap items with `origin: baseline` + `evidence:`, surface legacy-vs-code conflicts under `Open Questions & Ambiguities`, and never auto-approve migrated drafts.
