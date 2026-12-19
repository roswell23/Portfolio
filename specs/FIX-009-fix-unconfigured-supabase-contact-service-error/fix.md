---
artifact: fix
status: approved
version: 2
updated_at: '2026-12-19T10:35:33Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
  database: 0f90f42765356e5fb6107aa2910e07d2de7d04c208846a784cce57c53d2983d0
  design: 7ddc483417829cd56a29de0fdb3c028f1059052d5a8cb9e4fecdb41973a0cfe1
---

# Bug Fix: FIX-009 — Fix unconfigured Supabase contact service error

## 1. Traceability & Context Links
- **Fix ID:** `FIX-009`
- **Related Spec / Feature:** `FEAT-005` (`specs/FEAT-005-working-contact-form-with-supabase-brevo-email-notification`), `FIX-003` (`envDir: '..'`), `ADR-009`, `ADR-010`
- **Affected Invariants:**
  - Unified root `.env` read by Vite via `client/vite.config.js` (`envDir: '..'`)
  - Server-side Resend secrets (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_NOTIFY_EMAIL`) must be configured in Supabase Edge Function Secrets (never bundled into frontend)
  - Public frontend keys (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) must be present at Vite build/dev time

## 2. Verbatim Raw Bug Report
> `/agentic-fix` + screenshot showing red alert banner:
> `Contact service is not configured yet. Please reach out via email directly.`
> (Active document at time of report: `.env`, cursor on line 10)

## 3. Symptom & Reproduction
- **Observed Behavior:** Submitting the contact form displays the error banner:
  `Contact service is not configured yet. Please reach out via email directly.`
- **Expected Behavior:** Submitting a valid name, email, and message invokes the Supabase `submit-contact` Edge Function, persists the inquiry in `public.contact_messages`, triggers the Resend email notification (when configured), and displays the success confirmation.
- **Reproduction Steps:**
  1. Run the app (dev server or built site) without valid `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` loaded into Vite's `import.meta.env`.
  2. Fill out the contact form (`#contact`) with a valid name, email, and message.
  3. Submit the form.
  4. Observe the error thrown from `client/src/lib/supabase.js:18`.

## 4. Root Cause Analysis
- **Location:**
  - `client/src/lib/supabase.js` (`supabaseUrl`, `supabaseAnonKey`, `isSupabaseConfigured`, `supabase`, `submitContactMessage`, lines 3–19)
  - `client/vite.config.js` (`envDir: '..'`, line 6)
  - `.env` (gitignored root environment file)
  - `server/supabase/.temp/linked-project.json` (linked Supabase project ref: `hsfznnoytzpzhfbdzhrg`, name: `portfolio`)
- **Why It Happens:**
  1. `submitContactMessage` in `client/src/lib/supabase.js` throws `'Contact service is not configured yet. Please reach out via email directly.'` **only** when `supabase` is `null` — i.e., when `import.meta.env.VITE_SUPABASE_URL?.trim()` or `import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()` is falsy at Vite dev/build time.
  - **Environment:** Confirmed on the **deployed site** (Vercel / Netlify / GitHub Pages / etc.). Because `.env` is gitignored, the hosting provider's build pipeline receives empty `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` unless configured in the platform's environment variables, causing Vite to inline `undefined` into the production bundle and `supabase` to remain `null`.
  - **Local `.env` status (no secret values read or printed):**
     - `VITE_SUPABASE_URL` is currently set to the exact `.env.example` placeholder (`https://your-project-ref.supabase.co`).
     - `VITE_SUPABASE_ANON_KEY` is currently set to the exact `.env.example` placeholder (`your-supabase-anon-key`).
     - `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_NOTIFY_EMAIL` are uncommented in root `.env`. Vite ignores variables without the `VITE_` prefix (so they are not exposed to the client bundle), **but** the `submit-contact` Edge Function (`server/supabase/functions/submit-contact/index.ts`) reads them from Supabase Edge Function Secrets via `Deno.env.get(...)`, not from the root `.env`.
  - **Code hygiene findings:**
     - `client/src/lib/supabase.js:6` (`isSupabaseConfigured`) only checks `Boolean(supabaseUrl && supabaseAnonKey)` and does not reject `.env.example` placeholder strings.
     - `client/src/lib/supabase.js:14` still has a stale JSDoc comment referencing "Brevo email notification" even though ADR-010 switched delivery to Resend.

## 5. Surgical Fix Plan & Scope Boundaries
### In Scope (Files & Changes)
- `client/src/lib/supabase.js`:
  - Add placeholder-rejection validation so `isSupabaseConfigured` evaluates to `false` (and `supabase` stays `null`) when `VITE_SUPABASE_URL` or `VITE_SUPABASE_ANON_KEY` matches `.env.example` placeholders (`https://your-project-ref.supabase.co`, `your-supabase-anon-key`).
  - Update the JSDoc comment on `submitContactMessage` from "Brevo" to "Resend" (aligned with ADR-010).
- `client/src/test/supabase.test.js` (new focused unit test file):
  - Verify `isSupabaseConfigured` is `false` when env vars are missing/empty or set to `.env.example` placeholders, and `true` when valid values are provided.
  - Verify `submitContactMessage` throws the unconfigured error when `supabase` is `null`.
- `.env` (local developer file, gitignored — not committed):
  - Comment out/remove the unused uncommented `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_NOTIFY_EMAIL` lines so server-side secrets are not stored in root `.env`.
  - Leave clear instructions for the developer to set real `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in both root `.env` (for local dev) and the deployment hosting provider's build env vars, then redeploy.
- **Supabase secrets verification (read-only CLI check if available):**
  - Check whether `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_NOTIFY_EMAIL` are configured on linked project `hsfznnoytzpzhfbdzhrg` via `supabase secrets list` (key names only, never printing secret values).

### Out of Scope
- No commits of real credentials or `.env` files to git (`.env` remains gitignored).
- No changes to the `public.contact_messages` schema or RLS policies.
- No unrelated refactors to `Contact.jsx` UI/layout.

## 6. Regression Test Plan & Verification Criteria
- [ ] Placeholder rejection and unconfigured error behavior verified by `client/src/test/supabase.test.js`
- [ ] Existing test and build suite passes (`npm test` and `npm run build`) with no regressions
- [ ] Unused Resend lines cleaned from local root `.env` and Supabase Edge Function Secrets status confirmed for `hsfznnoytzpzhfbdzhrg`
- [ ] Deployment checklist documented: set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the hosting provider's environment variables and trigger a redeploy

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
