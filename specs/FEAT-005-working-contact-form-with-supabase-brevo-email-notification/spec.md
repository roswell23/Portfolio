---
artifact: spec
status: approved
version: 3
updated_at: '2026-12-16T12:17:49Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
  database: 0f90f42765356e5fb6107aa2910e07d2de7d04c208846a784cce57c53d2983d0
  design: 7ddc483417829cd56a29de0fdb3c028f1059052d5a8cb9e4fecdb41973a0cfe1
---

# Feature Specification (Fast-Track): FEAT-005 — Working Contact Form with Supabase & Resend Email Notification

## 1. Traceability & Context Impact Summary
- **Feature ID:** `FEAT-005` (`kind: feature`, Track: `Fast-Track`)
- **Roadmap Phase:** `FEATURES`
- **Depends On:** `P2-S4` (existing Contact section UI), `docs/database/architecture.md` (v2)
- **Project Context Delta:** None — covered in `docs/context/project-context.md` (v3).
- **Database Delta:** None — `public.contact_messages` schema and RLS rules already specified in `docs/database/architecture.md` (v2).
- **Design System Delta:** None — reuses existing `#contact` form layout and CSS tokens (`ADR-008`), adding accessible loading, success, and error states.

## 2. Verbatim Raw Request
> "pwede ko pa ba i habol gawing fullstack to?" → "option b [Supabase]" → "Working Contact Form (i-save ang inquiries sa Supabase DB)" → "dapat ma rereceive ko to sa personal email ko" → "brevo?" → "supabase + brevo goods?"

## 3. Sanitized Scope & Functional Requirements
### In Scope
- Supabase SQL migration creating `public.contact_messages` (columns, `CHECK` constraints, `(status, created_at DESC)` index, and RLS enabled with `anon` write-only policy).
- Supabase Edge Function (`supabase/functions/submit-contact/index.ts`) that sends a styled HTML transactional email notification via the Resend REST API (`POST https://api.resend.com/emails`) using server-side secrets (`RESEND_API_KEY`, optional `RESEND_FROM_EMAIL`, `CONTACT_NOTIFY_EMAIL`).
- Frontend Supabase client helper (`src/lib/supabase.js`) using `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, plus `.env.example` (no secrets committed).
- Update `src/sections/Contact.jsx` to submit form data (`name`, `email`, `message`) asynchronously with client-side validation, loading/disabled submit state, accessible error feedback, and success confirmation.
- Unit/component tests in `src/test/` covering validation, loading state, successful submission, and error handling (mocked Supabase client/fetch).

### Out of Scope
- Admin dashboard / authentication UI for viewing or managing `contact_messages` in-app (messages are viewed in Supabase Table Editor and personal email).
- Migrating `projects.js`, `skills.js`, or `socialLinks.js` into Supabase tables.
- Custom Express/Node.js backend server.

### Requirements (Functional, Data & UI)
1. **Single Edge Function Submission Flow (Option A):** `Contact.jsx` submits `{ name, email, message }` to the `submit-contact` Supabase Edge Function via `@supabase/supabase-js` (`supabase.functions.invoke('submit-contact', ...)`).
2. **Database Persistence:** The Edge Function validates inputs (`name` 1–120 chars, valid `email` 3–254 chars, `message` 1–5000 chars) and inserts the row into `public.contact_messages` with `status = 'new'` and `created_at = now()` (using `SUPABASE_SERVICE_ROLE_KEY` server-side, while keeping `anon` write-only RLS on the table).
3. **Personal Email Notification (Resend):** After persisting to `contact_messages`, the Edge Function sends a transactional email via Resend (`POST https://api.resend.com/emails`) to `CONTACT_NOTIFY_EMAIL` using `RESEND_API_KEY` and `RESEND_FROM_EMAIL` (defaulting to `Roswell Cruz Portfolio <onboarding@resend.dev>`). If DB persistence succeeds but Resend fails, the Edge Function logs the email error server-side and still returns success to the visitor (so inquiries are never lost and visitors do not double-submit).
4. **Scaffold-First Delivery:** Scaffold all SQL migrations, Edge Function code, `.env.example`, frontend Supabase client, `Contact.jsx` integration, and Vitest tests locally first so the developer can link Supabase and add Resend keys when ready.
5. **Security & Secrets Hygiene:** Only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` exist in client-side env vars; `RESEND_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and personal email secrets live exclusively in Supabase Edge Function Secrets.
6. **UI States & Accessibility:** `Contact.jsx` disables the submit button while `isSubmitting` is true, shows a clear loading indicator, announces success/error messages with `aria-live="polite"` / `role="status"` or `role="alert"`, and preserves form inputs if submission fails so the visitor does not lose their message.

## 4. Concise Implementation Plan & Tasks
- [x] Task 1 — Create Supabase SQL migration (`supabase/migrations/20261216110000_create_contact_messages.sql`) for `public.contact_messages`, constraints, index, and RLS policies.
- [x] Task 2 — Create Supabase Edge Function (`supabase/functions/submit-contact/index.ts`) integrating Resend REST API with CORS headers, Obsidian & Amber HTML email template, and server-side validation.
- [x] Task 3 — Install `@supabase/supabase-js`, add `.env.example` and `src/lib/supabase.js`, and wire `src/sections/Contact.jsx` + CSS feedback states.
- [x] Task 4 — Add/update Vitest tests in `src/test/journey-contact.test.jsx` and run `npm test` + `npm run build`.

## 5. Acceptance Criteria
- [x] Submitting valid `name`, `email`, and `message` in `#contact` persists a row in `public.contact_messages` and triggers a Resend email notification to the owner's personal email.
- [x] Invalid/empty inputs are rejected cleanly on both client and backend without clearing the user's typed message.
- [x] Network/API errors display a clear, accessible error message and keep form inputs intact for retry.
- [x] `npm test` and `npm run build` pass with zero errors, and no secret keys (`RESEND_API_KEY`, `service_role`) appear in frontend source or bundle.

## 6. Open Questions & Ambiguities
None — all ambiguities resolved.
