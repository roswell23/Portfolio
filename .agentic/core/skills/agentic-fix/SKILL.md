---
name: agentic-fix
description: Day-2 Bug Fix Intake — Diagnose root cause and sanitize vague bug report(s) into a draft fix.md or BATCH-NNN brief (zero coding; hands off to /agentic-grill).
argument_hint: "[vague bug symptom(s), QA bug list, error trace, or queued FIX-NNN ID]"
phase: 7
---

# Day-2 Bug Fix Intake — Root-Cause Analysis & Sanitization (Zero Coding)

Adopt the **Implementation Engineer** (read-only diagnostics) & **Requirements Analyst** roles.

> **Hard Boundary:** This skill **ONLY** diagnoses root cause, sanitizes the bug report, and drafts `fix.md` or `BATCH-NNN` (`status: draft`). **NEVER edit application source code here.** All patching and regression tests happen in `/agentic-implement` after explicit approval.

## 1. Zero-Prompt Context Load & Startup Gate
1. Run both deterministic helpers immediately:
   ```bash
   atool brief --json
   atool check --phase fix --json
   ```
   - If `atool check --phase fix --json` exits with `2`, report the exact findings and confirm with the developer before proceeding.
2. Read relevant canonical docs listed in `recommended_read_order` from `atool brief --json`—especially `docs/context/project-context.md`, `.agentic/memory/lessons-learned.md`, `.agentic/memory/decisions.md`, and any `docs/database/` or `docs/design/` invariants related to the bug(s).

## 2. Auto-Detect Mode & Read-Only Root-Cause Investigation
Inspect actual source code, tests, logs, and related `specs/` (never guess):
- **Queued ID Pickup (`/agentic-fix FIX-NNN`):** Matches an existing `PLANNED` or `IN PROGRESS` fix in `docs/roadmap/roadmap.yaml`. Do **not** call `atool roadmap add`; run `atool roadmap start <FIX-ID>` (if `PLANNED`) and write its sanitized `specs/<FIX-ID>-<slug>/fix.md`.
- **Mode A — Single Bug Fix:** One symptom, stack trace, or broken behavior.
- **Mode B — Batch QA Bug Dump (2+ distinct bugs):** Group/deduplicate bugs sharing a root cause, separate independent defects, and write `docs/changes/<BATCH-ID>-<slug>.md` (`kind: fix`, `status: draft`) using `next_ids.batch` from `atool brief --json` and `.agentic/core/templates/batch.md` (do **not** queue raw items into `roadmap.yaml` yet until grilled & approved).

## 3. Write Sanitized Draft Artifact (`status: draft`)

### Mode A — Single Bug Fix
1. Register & start (or `atool roadmap start <FIX-ID>` if picking up a queued fix; `FIX-*` automatically bypasses the sequential single-active-spec lock so urgent fixes can run alongside an `IN PROGRESS` feature spec):
   ```bash
   atool roadmap add --kind fix --title "<concise fix title>" --objective "<symptom -> verified root cause>" --start --json
   ```
2. Write `specs/FIX-NNN-<slug>/fix.md` (`status: draft`) using `.agentic/core/templates/fix.md`, documenting:
   - **Traceability & Context Links**
   - **Verbatim Raw Bug Report**
   - **Symptom & Reproduction Steps**
   - **Verified Root Cause Analysis** (exact file paths & symbols)
   - **Surgical Fix Plan & Strict Out-of-Scope Boundaries**
   - **Regression Test Plan & Verification Criteria**
   - **`## Open Questions & Ambiguities`:** List every uncertain reproduction detail, expected behavior gap, backward-compatibility trade-off, or business-rule conflict as `- [ ] <question>`. If reproduction, root cause, and expected behavior are 100% unambiguous, write `None — all ambiguities resolved.`.

### Mode B — Batch QA Bug Dump
1. Using `next_ids.batch` (e.g., `BATCH-001`) and `.agentic/core/templates/batch.md`, create `docs/changes/BATCH-NNN-<slug>.md` (`kind: fix`, `status: draft`) with:
   - **Verbatim Raw Bug List**
   - **Context Impact Scan & Root-Cause Grouping** (merging duplicate root causes, isolating independent fixes)
   - **Proposed Prioritized Fix Queue** (critical/blockers first, then logic/data, then UI/polish; target phase `FIXES`)
   - **`## Open Questions & Ambiguities`:** List every ambiguous bug report as `- [ ] <question>`.

## 4. Mandatory Handoff Gate (Zero Coding)
Present the verified root cause / sanitized summary and any open questions:
- **If 1 or more `- [ ]` open questions exist:** Do **not** run `atool approve` (the CLI rejects approval while open questions remain). Direct the developer to run:
  - `/agentic-grill FIX-NNN` (for single bug), or
  - `/agentic-grill BATCH-NNN` (for batch QA bugs).
- **Smart Zero-Ambiguity Shortcut (ONLY if 0 `- [ ]` open questions exist):** Present the sanitized Root Cause & Surgical Fix Plan (or batch queue) and ask for explicit developer confirmation to approve immediately:
  - Single fix: `atool approve fix FIX-NNN` → then direct to `/agentic-implement FIX-NNN`.
  - Batch bugs: `atool approve batch BATCH-NNN` → deterministically queue every fix via `atool roadmap add --kind fix ...` (without `--start`) → stop and direct to `/agentic-fix FIX-001` one fix at a time.
