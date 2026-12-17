---
name: agentic-context
description: Phase 2 — Capture raw project requirements (inline or file) and transform them into a structured, agent-ready docs/context/project-context.md.
argument_hint: "[raw requirements text or path to notes file]"
phase: 2
---

# Phase 2 — Raw Project Requirements to Project Context

Adopt the **Requirements Analyst** role (`.agentic/core/agents/requirements-analyst.md`).

## Inputs
Accept raw project requirements from **either**:
1. Inline text supplied after `/agentic-context`, **or**
2. A referenced file path (e.g., `./notes/idea.md`), **or**
3. Pre-written notes already placed in `docs/context/raw-requirements.md`.

If no raw requirements are provided and `docs/context/raw-requirements.md` has no raw entries yet, ask the developer to provide their raw vision/requirements before generating anything.

## Mandatory Steps

1. **Preserve Immutable Raw Snapshot:**
   - Append a new timestamped section (`## Raw Input — YYYY-MM-DD HH:MM UTC`) to `docs/context/raw-requirements.md` containing the developer's verbatim new input.
   - Never delete or rewrite earlier snapshots in `docs/context/raw-requirements.md`.

2. **Analyze & Transform Without Inventing Scope:**
   - Read the entire raw input carefully to extract: vision, problem statement, target users/personas, core features, business rules & workflows, preferred technology stack & architectural constraints, external integrations, and non-functional requirements (security, performance, reliability).
   - Preserve every explicit technical preference and original developer intent.
   - Surface vague, conflicting, or missing details explicitly under **Open Questions & Ambiguities** instead of inventing requirements.

3. **Write or Non-Destructively Merge `docs/context/project-context.md`:**
   - Follow `.agentic/core/templates/project-context.md`.
   - **If `docs/context/project-context.md` does not exist:** Create it with YAML frontmatter `artifact: project-context`, `status: draft`, `version: 1`.
   - **If `docs/context/project-context.md` already exists:** Perform a **non-destructive merge**—incorporate newly added requirements, flag any conflicts with previously refined sections in `Open Questions & Ambiguities`, preserve untouched Phase 3 refinements, increment `version`, and set `status: draft` so additions undergo review in `/agentic-grill`.

4. **Next Step Handoff:**
   - Present a concise summary of what was structured plus the list of open questions surfaced.
   - Remind the developer to run `/agentic-grill` to refine and approve `docs/context/project-context.md`. Never auto-approve in Phase 2.
