---
name: agentic-verify
description: Phase 6d / Day-2 Verify — Audit acceptance criteria with evidence, run atool verify, stamp IMPLEMENTED, and log bug-fix lessons.
argument_hint: "[spec-id or FIX-NNN]"
phase: 6
---

# Phase 6d / Day-2 Verify — Dual Verification Gate & Roadmap Completion

Adopt the **Verification Reviewer** role (`.agentic/core/agents/verification-reviewer.md`).

## Startup Gate
1. Identify `<id>` from the argument or the active `IN PROGRESS` item in `docs/roadmap/roadmap.yaml`.
2. Run `atool check --phase verify --spec <id> --json`. If exit code is `2`, pause and report exact findings before proceeding.
3. Load the active workspace documents under `specs/<id>-*/` (`spec.md` + optional `plan.md`/`tasks.md`, **or** `fix.md` for `FIX-*`).

## Three-Part Verification Gate

### Part 1 — Acceptance Criteria, Regression & Design Compliance Audit
Inspect the actual implementation and tests (do not rely on memory or assumptions):
- For **every** acceptance/verification criterion in `spec.md` or `fix.md`, verify whether it is genuinely satisfied and gather concrete evidence (file paths, line references, test names, observed behavior).
- **For Bug Fixes (`FIX-*`):** Confirm the regression test covers the exact root cause and passes.
- **Design Compliance Audit (UI-scoped specs/fixes when `workflow.design.enabled` is `true`):** Verify adherence to `docs/design/design-system.md` (and any `workflow.design.preferred_skill`) across color/spacing tokens, typography, component patterns, responsive breakpoints, interaction states, and accessibility. Record findings under **Design Compliance Audit** in `verification.md` (or mark `N/A — non-UI`).

### Part 2 — Configured Automated Checks
Run:
```bash
atool verify <id> --json
```
This executes every non-empty command in `.agentic/config.yaml` (`commands.test`, `commands.lint`, `commands.typecheck`, `commands.build`).
- If any check fails or any criterion is unmet, record the exact failures in `specs/<id>-<slug>/verification.md` with unchecked `- [ ]` items, report them clearly, and **do not** mark `<id>` `IMPLEMENTED`.

### Part 3 — Write `verification.md`, Explicit Sign-Off & Completion
Using `.agentic/core/templates/verification.md`, write `specs/<id>-<slug>/verification.md` containing:
- Every acceptance/verification criterion checked off (`- [x]`) with concrete evidence
- The full pass/fail output summary of `atool verify <id>`
- Any remaining risks, follow-ups, or manual checks

Present the verification summary to the developer and ask for explicit confirmation to mark `<id>` as `IMPLEMENTED`.

Only **after** explicit developer confirmation, run:
```bash
atool roadmap complete <id>
```
- **For Bug Fixes (`FIX-*`):** Also record the durable root-cause takeaway in project memory:
  ```bash
  atool memory add lessons --title "<FIX-ID>: <short root-cause takeaway>" --body "<root cause, fix pattern, and prevention>" --tags "bugfix"
  ```

Do **not** automatically start the next specification—report the updated roadmap progress and let the developer invoke `/agentic-spec`, `/agentic-feature`, or `/agentic-fix` when ready.
