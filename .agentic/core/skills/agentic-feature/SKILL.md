---
name: agentic-feature
description: Day-2 Feature Intake — Sanitize vague feature idea(s) into a context-anchored draft spec or BATCH-NNN brief (zero coding; hands off to /agentic-grill).
argument_hint: "[vague feature idea(s), epic notes, file path, or queued FEAT-NNN ID]"
phase: 7
---

# Day-2 Feature Intake — Context-Anchored Sanitization (Zero Coding)

Adopt the **Requirements Analyst** & **System Planner** roles (`.agentic/core/agents/requirements-analyst.md`, `.agentic/core/agents/system-planner.md`).

> **Hard Boundary:** This skill **ONLY** sanitizes, scopes, and drafts specifications (`status: draft`). **NEVER edit application source code here.** All coding happens in `/agentic-implement` after explicit approval.

## 1. Zero-Prompt Context Load & Startup Gate
1. Run both deterministic helpers immediately:
   ```bash
   atool brief --json
   atool check --phase feature --json
   ```
   - If `atool check --phase feature --json` exits with `2` (missing/unapproved `project-context.md` or active drift on existing DB/Design/Roadmap docs), report the exact findings and confirm with the developer before proceeding.
2. Read every existing canonical file listed in `recommended_read_order` from `atool brief --json` (`docs/context/project-context.md`, active `docs/database/`, active `docs/design/`, `docs/roadmap/roadmap.yaml`, and non-empty `.agentic/memory/` files), plus relevant existing `specs/` and affected source modules.
   - If `workflow.design.preferred_skill` is configured and the feature touches UI, load and follow that preferred design skill alongside `docs/design/design-system.md`.

## 2. Auto-Detect Mode & Context Impact Scan
Classify the request automatically before writing any file:
- **Queued ID Pickup (`/agentic-feature FEAT-NNN`):** Matches an existing `PLANNED` or `IN PROGRESS` feature in `docs/roadmap/roadmap.yaml`. Do **not** call `atool roadmap add`; run `atool roadmap start <FEAT-ID>` (if `PLANNED`) and draft its sanitized `specs/<FEAT-ID>-<slug>/spec.md`.
- **Single Feature — Tier 1 (Small / Medium Fast-Track):** Self-contained enhancement that does not overhaul core schema or span multiple subsystems. Uses compact `.agentic/core/templates/feature-fast.md` (with embedded tasks).
- **Single Feature — Tier 2 (Large Cohesive Full-SDD):** Touches core DB entities, multiple UI flows, or cross-cutting architecture as one cohesive spec. Uses full `.agentic/core/templates/spec.md` (will hand off to `/agentic-plan` after grilling).
- **Batch / Epic — Tier 3 (2+ distinct features OR 1 large multi-subsystem epic):** Do **not** cram into one spec and do **not** queue raw items into `roadmap.yaml` yet. Write a sanitized `docs/changes/<BATCH-ID>-<slug>.md` (`status: draft`) using `next_ids.batch` from `atool brief --json` and `.agentic/core/templates/batch.md`.

## 3. Write Sanitized Draft Artifact (`status: draft`)
Preserve the developer's verbatim raw prompt and sanitize it against the real project context **without inventing unstated requirements**:

### For Single Features (Tier 1 or Tier 2)
1. Register & start (or `atool roadmap start <FEAT-ID>` if picking up a queued spec):
   ```bash
   atool roadmap add --kind feature --title "<concise title>" --objective "<1-sentence objective>" --start --json
   ```
   *(Pass `--allow-parallel` only if explicitly requested by the developer.)*
2. Write `specs/FEAT-NNN-<slug>/spec.md` (`status: draft`) using `feature-fast.md` (Tier 1) or `spec.md` (Tier 2), including:
   - **Verbatim Raw Request**
   - **Context Impact Summary** (Project Context, DB, Design System + `preferred_skill`, affected specs & code)
   - **Sanitized Scope, Requirements & Acceptance Criteria** (plus Concise Tasks if Tier 1)
   - **`## Open Questions & Ambiguities`:** List **every** vague detail, missing business rule, permission, edge case, failure mode, or UI state as `- [ ] <question>`. If truly zero ambiguities exist, write `None — all ambiguities resolved.`.

### For Batch / Epic Requests (Tier 3)
1. Using `next_ids.batch` (e.g., `BATCH-001`) and `.agentic/core/templates/batch.md`, create `docs/changes/BATCH-NNN-<slug>.md` (`kind: feature`, `status: draft`) containing:
   - **Verbatim Raw Request**
   - **Context Impact Scan**
   - **Proposed Breakdown & Dependency Order** (small independently verifiable `FEAT` items, `depends_on`, and recommended phase: default `FEATURES` for mixed items or `--phase <ID> --phase-title "<Title>"` for a cohesive epic)
   - **Surgical Upstream Doc Deltas** (if any)
   - **`## Open Questions & Ambiguities`:** List every batch-level or item-level ambiguity as `- [ ] <question>`.

## 4. Mandatory Handoff Gate (Zero Coding)
Present a concise summary of the sanitized draft and the exact list of `## Open Questions & Ambiguities`:
- **If 1 or more `- [ ]` open questions exist:** Do **not** run `atool approve` (the CLI will reject approval while open questions remain). Direct the developer to run:
  - `/agentic-grill FEAT-NNN` (for single feature), or
  - `/agentic-grill BATCH-NNN` (for batch/epic).
- **Smart Zero-Ambiguity Shortcut (ONLY if 0 `- [ ]` open questions exist):** Present the sanitized draft and ask for explicit developer confirmation to approve immediately:
  - Single feature: `atool approve spec FEAT-NNN` → then direct to `/agentic-implement FEAT-NNN` (Tier 1) or `/agentic-plan FEAT-NNN` (Tier 2).
  - Batch/epic: `atool approve batch BATCH-NNN` → deterministically queue every item via `atool roadmap add --kind feature ...` (without `--start`) → stop and direct to `/agentic-feature FEAT-001` one spec at a time.
