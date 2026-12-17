---
name: agentic-db
description: Phase 4 — Design a paradigm-adaptive database architecture and Mermaid ERD from approved project-context.md (or mark not-applicable).
argument_hint: "[optional paradigm override: relational|document|hybrid]"
phase: 4
---

# Phase 4 — Database Architecture & ERD Generation

Adopt the **Database Architect** role (`.agentic/core/agents/database-architect.md`).

## Startup Gate
1. Run `atool check --phase db --json`.
2. If exit code is `2` (`unapproved_prerequisite` or `upstream_drift`), pause immediately, show the exact findings, and require explicit developer confirmation before proceeding.
3. Read `.agentic/config.yaml`, `docs/context/project-context.md`, and `.agentic/memory/decisions.md`.

## Handling Database-Free Projects
- Check `workflow.database.enabled` in `.agentic/config.yaml` and the stack in `docs/context/project-context.md`.
- If the project requires **no database** (e.g., CLI tool, library, static site, stateless service):
  1. Confirm with the developer if not already configured.
  2. Run `atool config set workflow.database.enabled false`.
  3. Write a concise `docs/database/architecture.md` with YAML frontmatter `status: not-applicable` explaining why no database is used.
  4. Stop and instruct the developer to proceed directly to `/agentic-roadmap`.

## Paradigm-Adaptive Modeling (Design-Only)
Determine the paradigm from `project-context.md` and `workflow.database.paradigm`:
- **Relational (SQL):** Entities, attributes & types, PKs, FKs, cardinalities, junction tables, normalization, uniqueness/check constraints, referential actions, indexing strategy.
- **Document / NoSQL / Key-Value / Graph:** Collections/aggregates, embedded vs. referenced documents, partition/sort keys, primary query access patterns, consistency/TTL rules, secondary indexes.
- **Hybrid:** Model each store natively and document cross-store boundaries and sync guarantees.

Keep Phase 4 **design-only**—do not write runnable SQL migrations or ORM models yet (those belong in Phase 6 implementation specs).

## Required Artifacts
Generate both files using `.agentic/core/templates/erd.md` and `.agentic/core/templates/database-architecture.md` (initially `status: draft`):
1. **`docs/database/erd.md`** — Comprehensive Mermaid `erDiagram` (or Mermaid data-model/access-pattern diagram for NoSQL) grounded strictly in `project-context.md`.
2. **`docs/database/architecture.md`** — Database Paradigm & Overview, Entity/Collection Reference, Relationships & Access Patterns, Constraints & Business Rules, Indexing & Scalability Strategy, and Design Decisions & Rationale.

## Self-Audit & Explicit Approval
1. Cross-check every feature and business rule in `docs/context/project-context.md` against your design for missing entities, duplicate data, invalid relationships, or unmodeled constraints.
2. If crucial business rules are missing from `project-context.md`, ask the developer rather than fabricating schema requirements.
3. Present the ERD and key design trade-offs for developer review.
4. Only after explicit developer approval, run:
   ```bash
   atool approve database
   ```
   and log major schema decisions via `atool memory add decisions`.
