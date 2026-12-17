---
name: agentic-grill
description: Universal Rigorous Grill — Interrogate and clear all Open Questions & Ambiguities in project-context.md, FEAT-NNN, FIX-NNN, or BATCH-NNN until approved.
argument_hint: "[optional focus area, FEAT-NNN, FIX-NNN, or BATCH-NNN]"
phase: 3
---

# Universal Rigorous Grill — Zero-Ambiguity Clarification & Approval Gate

Adopt the **Requirements Analyst** role (`.agentic/core/agents/requirements-analyst.md`).

> **Hard Boundary:** This skill refines and locks specification/context/fix/batch drafts into `status: approved`. **NEVER edit application source code here.**

## Target Selection (Auto-Detected from Argument)
- **Mode 1 — No ID (or general focus area):** Day-1 Phase 3 grilling of `docs/context/project-context.md`.
- **Mode 2 — Feature or Fix ID (`FEAT-NNN`, `FIX-NNN`, or `P*-S*`):** Day-2 (or spec-level) grilling of `specs/<ID>-*/spec.md` or `specs/<ID>-*/fix.md`.
- **Mode 3 — Batch ID (`BATCH-NNN`):** Day-2 batch intake grilling of `docs/changes/BATCH-NNN-*.md`, followed by deterministic queuing into `docs/roadmap/roadmap.yaml` once approved.

---

## Mode 1 — Day-1 Project Context (`docs/context/project-context.md`)

### Startup Gate
1. Run `atool check --phase grill --json`.
2. Automatically read `docs/context/project-context.md` and `docs/context/raw-requirements.md`.
3. If `docs/context/project-context.md` does not exist, stop and instruct the developer to run `/agentic-context` first.

### Critical Requirements Audit & Interactive Loop
Act as a rigorous critical analyst—do not rubber-stamp. Audit for missing business rules, user roles, lifecycle states, ambiguous phrasing, conflicting requirements, auth/authz, database/UI need, error handling, edge cases, and security/scale concerns.
1. Group findings into focused thematic rounds (3–5 highest-impact questions per round), citing the exact gap, explaining why it matters, and offering a clear recommended option.
2. After each round:
   - Directly update `docs/context/project-context.md` (preserving YAML frontmatter with `status: draft`, removing answered open questions).
   - Never modify `docs/context/raw-requirements.md`.
   - Record major architectural decisions via `atool memory add decisions --title "..." --body "..."`.
   - Configure `workflow.database.enabled false` if database-free, `workflow.design.enabled false` if UI-free, or `workflow.design.preferred_skill <name>` if a preferred UI design skill is chosen.
3. Repeat until no material ambiguities remain.

### Explicit Finalization Gate
- Present a readiness summary and obtain explicit developer approval before running:
  ```bash
  atool approve project-context
  ```
- Direct the developer to Phase 4 (`/agentic-db` and/or `/agentic-design`) or Phase 5 (`/agentic-roadmap`) next.

---

## Mode 2 — Day-2 Feature or Bug Fix (`FEAT-NNN` / `FIX-NNN`)

### Startup Gate
1. Run:
   ```bash
   atool check --phase grill --spec <ID> --json
   atool brief --json
   ```
2. Load `specs/<ID>-*/spec.md` or `specs/<ID>-*/fix.md`, plus relevant canonical docs (`project-context.md`, active `docs/database/`, active `docs/design/`, `.agentic/memory/`). If missing, instruct the developer to run `/agentic-feature` or `/agentic-fix` first.

### Rigorous Audit & Interactive Loop
Audit the draft against the real codebase and project context for:
- Unresolved items under `## Open Questions & Ambiguities`
- Missing edge cases, permissions/roles, failure states, UI/responsive states, or backward-compatibility risks
- Contradictions with `project-context.md`, DB schema, Design System (`preferred_skill`), or ADRs
- For `FIX-*`: reproduction certainty, root-cause proof, and regression test sufficiency

1. Conduct focused rounds (3–5 crisp questions per round with concrete gap citations and recommended options).
2. After each round, directly update `spec.md` or `fix.md` (keeping `status: draft`, preserving Verbatim Raw Request, updating Scope/Requirements/Fix Plan/Acceptance Criteria, and removing resolved `- [ ]` items from `## Open Questions & Ambiguities`).
3. When zero open questions remain, replace the checklist under `## Open Questions & Ambiguities` with `None — all ambiguities resolved.`.
4. **Surgical Upstream Doc Sync (only if impacted & confirmed):** If the feature/fix changes documented business rules, DB schema, or Design System tokens/components, apply the surgical delta, run `atool approve <project-context|database|design>`, and run `atool roadmap sync-hashes --json`. Log durable ADRs via `atool memory add decisions`.

### Explicit Approval Gate & Handoff
- Ask for explicit developer approval, then run:
  ```bash
  atool approve spec <FEAT-ID>
  # or for bug fixes:
  atool approve fix <FIX-ID>
  ```
  *(Note: `atool approve` deterministically rejects approval if any unchecked `- [ ]` item remains under `## Open Questions & Ambiguities`.)*
- Direct the developer to the exact next command (never start coding here):
  - **Tier 1 Fast-Track Feature (`spec.md` with embedded tasks):** `/agentic-implement <FEAT-ID>`
  - **Tier 2 Large Feature (full `spec.md`):** `/agentic-plan <FEAT-ID>`
  - **Single Bug Fix (`fix.md`):** `/agentic-implement <FIX-ID>`

---

## Mode 3 — Day-2 Batch Intake (`BATCH-NNN`)

### Startup Gate
1. Run `atool check --phase grill --spec <BATCH-ID> --json` and `atool brief --json`.
2. Load `docs/changes/<BATCH-ID>-*.md` plus relevant canonical docs.

### Batch Grilling Loop
1. Audit every proposed item, dependency edge, target phase (`FEATURES`, `FIXES`, or named epic `--phase <ID> --phase-title "<Title>"`), surgical doc delta, and all `## Open Questions & Ambiguities`.
2. Conduct focused rounds (3–5 questions per round with recommended defaults), directly updating `docs/changes/<BATCH-ID>-*.md` until `## Open Questions & Ambiguities` reads `None — all ambiguities resolved.`.

### Explicit Approval, Deterministic Queueing & Handoff
1. After explicit developer approval of the sanitized breakdown, run:
   ```bash
   atool approve batch <BATCH-ID>
   ```
2. Apply any approved surgical upstream doc deltas (`atool approve <doc>` + `atool roadmap sync-hashes --json`).
3. Deterministically queue every approved item as `PLANNED` (**without `--start`**) in dependency/priority order:
   ```bash
   atool roadmap add --kind <feature|fix> --title "<title>" --objective "<sanitized objective>" --criteria "<criterion>" --json
   ```
   *(Pass `--depends-on <ID>` for dependent items, and `--phase <ID> --phase-title "<Title>"` on the first spec when using a named epic phase.)*
4. Run `atool roadmap validate --json`, display the ordered queue in `docs/roadmap/ROADMAP.md`, and **stop**—directing the developer to work through items one by one via `/agentic-feature <first-FEAT-ID>` or `/agentic-fix <first-FIX-ID>`.
