---
name: agentic-git
description: Optional Git Workflow — Manage guarded branching, AI-authored Conventional Commits, SemVer releases, conflict-safe merges, and deployment prep via atool git.
argument_hint: "[start|commit|merge|release|push|deploy-prep|status] [details]"
phase: 7
---

# Optional Git Workflow & Release Management (`/agentic-git`)

Use this skill to manage the full Git lifecycle safely through deterministic `atool git` guard rails—supporting both **local-only** and **remote-connected** repositories without risking accidental production changes or lost work.

## 1. Mandatory Preflight Inspection (Always Run First)
Run immediately before any Git operation:
```bash
atool git status --json
```
- Inspect `workflow_mode` (`no-git` | `local-only` | `remote-connected`), `current_branch`, `is_dirty`, `has_commits`, `remotes`, and `git_workflow_enabled`.
- If `workflow_mode == "local-only"`, proceed cleanly with local branching, committing, merging, and tagging—**never** attempt `git push` or pass `--push` unless the developer connects a remote first.
- If `git_workflow_enabled` is `false` and the developer wants persistent Git workflow rules compiled across agents, offer:
  ```bash
  atool config set workflow.git.enabled true
  ```

## 2. Standard Operations

### A. Start Work on the Right Branch
```bash
atool git start <feature|fix|refactor|hotfix> "<short-name>" --json
```
- Automatically roots `feature/*`, `fix/*`, and `refactor/*` from `develop` (`gitflow`) or `main` (`github-flow`), auto-bootstraps `develop` from `main` when absent, and always roots `hotfix/*` from `main`.
- Refuses to switch branches if the working tree has uncommitted changes (`dirty_working_tree`).

### B. AI-Authored Conventional Commit (Zero-LLM CLI Boundary)
1. Inspect staged/unstaged changes first (`git status --short` and `git diff --staged` or `git diff`).
2. Author a crisp, accurate Conventional Commit message (`feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, optional scope, `!` / `--breaking-note` for SemVer MAJOR).
3. Present the proposed commit message and staged files to the developer (or commit directly when explicitly asked), then execute:
   ```bash
   atool git commit -m "<type>(<scope>): <description>" [--all] [--json]
   ```
   - Lightweight checks (`commands.lint`, `commands.typecheck`) run automatically; direct commits on the production branch are blocked by default.

### C. Safe Merge & Hotfix Integration
```bash
atool git merge [--source <branch>] [--target <branch>] [--delete-branch] [--json]
```
- Runs the full verification suite (`test`, `lint`, `typecheck`, `build`).
- Aborts merge conflicts cleanly (`git merge --abort`) without overwriting existing changes.
- Automatically back-merges `hotfix/*` from `main` into `develop` in `gitflow` mode.
- **Explicit Confirmation Gate:** Merging into `production_branch` (`main`) or passing `--push` / `--pr` requires explicit developer confirmation (`--confirm-prod`).

### D. SemVer Version Check & Release Management
1. Preview next SemVer version & changelog impact:
   ```bash
   atool git version --json
   atool git release [--pre alpha|beta|rc] --dry-run --json
   ```
2. After explicit developer confirmation:
   - Pre-release on `develop`: `atool git release --pre rc [--push] --json`
   - Production release on `main`: `atool git release --confirm-prod [--push] --json`
   *(Syncs detected/configured version manifests + `CHANGELOG.md` and creates an annotated `v`-prefixed Git tag. Never auto-deploys.)*

### E. Deployment Preparation & Guarded Push
- Verify deployment readiness without deploying:
  ```bash
  atool git deploy-prep --env <dev|prod> --json
  ```
- Only pass `--deploy` (and `--confirm-prod` for `prod`) when explicitly instructed by the developer AND `commands.deploy_dev` / `commands.deploy_prod` is configured.
- For guarded pushes (fails cleanly with `missing_remote` if `origin` is absent):
  ```bash
  atool git push [--tags] --json
  ```
