---
name: review-drift
description: Prompt snippet for assessing upstream artifact hash drift reported by `atool check`.
---

# Upstream Drift Reassessment Prompt

1. Run `atool check --json` to list all artifacts with `upstream_drift` warnings.
2. Inspect the git diff or recent edits to the upstream artifact (`docs/context/project-context.md` or `docs/database/architecture.md`).
3. Summarize exactly which downstream sections (entities, roadmap specs, or active `spec.md`) are impacted and which remain valid.
4. Propose targeted updates (or `atool roadmap supersede` if an active/planned spec is invalidated) and ask the developer to confirm before modifying and re-approving downstream artifacts.
