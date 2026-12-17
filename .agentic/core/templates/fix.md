---
artifact: fix
status: draft
version: 1
updated_at: ""
upstream_hashes:
  project_context: ""
---

# Bug Fix: <FIX-ID> — <Title>

## 1. Traceability & Context Links
- **Fix ID:** `<FIX-ID>`
- **Related Spec / Feature:** `<P*-S* / FEAT-* or N/A>`
- **Affected Invariants:** `<project-context.md / database / design-system sections>`

## 2. Verbatim Raw Bug Report
> `<developer's original raw prompt preserved verbatim>`

## 3. Symptom & Reproduction
- **Observed Behavior:** ...
- **Expected Behavior:** ...
- **Reproduction Steps:**
  1. ...

## 4. Root Cause Analysis
- **Location:** `<file paths and functions/symbols>`
- **Why It Happens:** ...

## 5. Surgical Fix Plan & Scope Boundaries
### In Scope (Files & Changes)
- `<path>`: ...

### Out of Scope
- No unrelated refactors or schema changes outside this fix.

## 6. Regression Test Plan & Verification Criteria
- [ ] Root cause resolved and reproduction steps now produce expected behavior
- [ ] Regression test added/updated (`<test file / scenario>`) and passing
- [ ] Existing test/lint/typecheck/build suite passes with no regressions

## 7. Open Questions & Ambiguities
<!-- List every unresolved ambiguity as `- [ ] Question ...`. Replace with `None — all ambiguities resolved.` once cleared via /agentic-grill. -->
- [ ] ...
