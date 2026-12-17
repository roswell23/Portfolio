---
artifact: fix
status: approved
version: 2
updated_at: '2026-12-16T14:43:52Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
  database: 0f90f42765356e5fb6107aa2910e07d2de7d04c208846a784cce57c53d2983d0
  design: 7ddc483417829cd56a29de0fdb3c028f1059052d5a8cb9e4fecdb41973a0cfe1
---

# Bug Fix: FIX-003 — Restructure Project into Client and Server Directories

## 1. Traceability & Context Links
- **Fix ID:** `FIX-003`
- **Related Spec / Feature:** `P1-S1` / `P3-S1` / `docs/context/project-context.md`
- **Affected Invariants:**
  - `docs/context/project-context.md` (currently `status: draft`, updated `2026-12-16T10:36:00Z` to pair the React + Vite frontend with Supabase without a separate custom backend server).
  - `atool` CLI & SDD workspace paths (`.agentic/`, `docs/`, `specs/`, `package.json`, `vite.config.js`).

## 2. Verbatim Raw Bug Report
> `can you fix this file structure client server`

## 3. Symptom & Reproduction
- **Observed Behavior:**
  - In `my-project/`, the React + Vite frontend (`index.html`, `vite.config.js`, `src/`, `public/`, `package.json`) and the Supabase backend assets (`supabase/functions/submit-contact/index.ts`, `supabase/migrations/20261216110000_create_contact_messages.sql`) both sit at the repository root alongside `.agentic/`, `docs/`, and `specs/`.
  - There are no dedicated `client/` and `server/` directories.
- **Expected Behavior:**
  - Clarify and apply a clean, working `client` / `server` directory structure without breaking `npm run dev`, `npm run build`, `npm test`, Supabase CLI workflows, or `atool` SDD commands.
- **Reproduction Steps:**
  1. List the contents of `c:\Users\roswe\Desktop\python\proj2\my-project`.
  2. Observe `src/`, `public/`, `index.html`, `vite.config.js`, and `supabase/` all sitting at the root instead of separated `client/` and `server/` folders.

## 4. Root Cause Analysis
- **Location:**
  - `c:\Users\roswe\Desktop\python\proj2\my-project\` (root layout)
  - `my-project/package.json` (`scripts`: `vite`, `vite build`, `vitest run`)
  - `my-project/vite.config.js` (`setupFiles: './src/test/setup.js'`)
  - `my-project/supabase/` (`functions/submit-contact/index.ts`, `migrations/20261216110000_create_contact_messages.sql`)
  - `my-project/docs/context/project-context.md` (currently `status: draft`)
- **Why It Happens:**
  - The project was scaffolded as a single-root Vite + React app (`P1-S1`), and `supabase/` was added directly at the root later. Moving files into `client/` and `server/` requires updating Vite/Vitest config, `package.json` scripts, `.env` / `.gitignore`, test path assumptions (e.g. `src/test/seo-a11y-build.test.jsx`), and Supabase CLI expectations.

## 5. Surgical Fix Plan & Scope Boundaries
### In Scope (Files & Changes)
- **`client/` (Vite + React Frontend Package):**
  - Move `src/`, `public/`, `index.html`, and `vite.config.js` into `client/`.
  - Create `client/package.json` with the React/Vite/Vitest dependencies and `dev`, `build`, `preview`, `test` scripts.
  - Configure `client/vite.config.js` with `envDir: '..'` (so Vite reads the unified root `.env`), `setupFiles: './src/test/setup.js'`, and `build.outDir: 'dist'` (`client/dist/`).
  - Update path assertions in `client/src/test/seo-a11y-build.test.jsx` (and any relative root-file reads in tests) so `vitest run` resolves `client/index.html`, `client/src/...`, and `client/dist/` cleanly.
- **`server/` (Supabase Backend Package):**
  - Move `supabase/` (`functions/submit-contact/index.ts`, `migrations/20261216110000_create_contact_messages.sql`, `.temp/`) into `server/supabase/`.
  - Create `server/package.json` with convenience scripts wrapping `npx supabase --workdir . ...` (e.g., `status`, `functions:deploy`, `db:push`).
- **Root (`my-project/`) Unified Config & Delegation:**
  - Keep `.env`, `.env.example`, `.gitignore`, `.agentic/`, `docs/`, and `specs/` at `my-project/` root (update `.gitignore` to ignore `client/dist` and `**/node_modules`).
  - Update root `package.json` to delegate `dev`, `build`, `preview`, and `test` to `client/` (e.g., `npm --prefix client run ...`) and add `server:*` helper scripts so `atool` (`npm test`, `npm run build`) and root developer commands keep working without friction.
- **Upstream Context Alignment:**
  - Align & approve `docs/context/project-context.md` (`Supabase-backed`, `client/` + `server/supabase/` layout, no custom Node server) and run `atool roadmap sync-hashes --json`.

### Out of Scope
- Adding a custom Node.js/Express server.
- Rewriting application UI/UX or changing portfolio content.
- Changing database schema or Edge Function business logic.

## 6. Regression Test Plan & Verification Criteria
- [ ] `npm run build` from `my-project/` builds `client/dist/` cleanly (`exit_code: 0`).
- [ ] `npm test` from `my-project/` runs `client/` Vitest suite with resolved `client/` paths.
- [ ] `npm run dev` from `my-project/` starts Vite dev server reading root `.env` (`envDir: '..'`).
- [ ] `server/supabase/` preserves `functions/submit-contact/index.ts` and `migrations/20261216110000_create_contact_messages.sql` with `server/package.json` `--workdir` scripts.
- [ ] `.agentic/`, `docs/`, `specs/`, `.env`, `.env.example`, and `.gitignore` remain intact at `my-project/` root.

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
