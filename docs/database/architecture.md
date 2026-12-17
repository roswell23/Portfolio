---
artifact: database-architecture
status: approved
version: 2
updated_at: '2026-12-16T10:51:04Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
---

# Database Architecture

## 1. Database Paradigm & Overview
- **Paradigm:** Relational (SQL)
- **Engine & Platform:** PostgreSQL 15+ hosted on **Supabase** (BaaS), accessed from the React + Vite frontend via `@supabase/supabase-js` (PostgREST).
- **Architectural Rationale:** Portfolio showcase data (`projects.js`, `skills.js`, `socialLinks.js`) remains in local static JS modules for zero-latency rendering, while visitor contact form submissions require durable, queryable, and secure persistence. Supabase provides managed PostgreSQL, an auto-generated REST API, and database-enforced Row-Level Security (RLS) without requiring a separate custom Express/Node backend server.

## 2. Entity / Collection Reference

### `public.contact_messages`
Stores visitor inquiries submitted through the `#contact` form.

| Column | Type | Nullable | Default | Constraints / Notes |
|---|---|---|---|---|
| `id` | `uuid` | No | `gen_random_uuid()` | Primary Key |
| `name` | `text` | No | — | `CHECK (char_length(btrim(name)) BETWEEN 1 AND 120)` |
| `email` | `text` | No | — | `CHECK (char_length(btrim(email)) BETWEEN 3 AND 254 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')` |
| `message` | `text` | No | — | `CHECK (char_length(btrim(message)) BETWEEN 1 AND 5000)` |
| `status` | `text` | No | `'new'` | `CHECK (status IN ('new', 'read', 'archived'))` |
| `created_at` | `timestamptz` | No | `now()` | UTC creation timestamp |

## 3. Relationships & Access Patterns
- **Relationships:** Standalone single-entity schema (`contact_messages`) at this stage; no foreign keys required until an Admin/Projects CMS or Auth layer is introduced in a future spec.
- **Primary Access Patterns:**
  1. **Public Visitor Submission (`anon` role):** `INSERT INTO public.contact_messages (name, email, message) VALUES (...)` via `@supabase/supabase-js` without returning other users' rows (use `insert(...).throwOnError()` without `.select()`, since `anon` has no `SELECT` permission).
  2. **Owner Review (`service_role` / Supabase Dashboard):** `SELECT * FROM public.contact_messages WHERE status = $1 ORDER BY created_at DESC` for triaging inquiries.

## 4. Business Rules & Data Integrity Constraints
- **Row-Level Security (RLS):**
  - `RLS` is **enabled** on `public.contact_messages`.
  - **Insert Policy (`anon`, `authenticated`):** Allowed (`WITH CHECK (true)`), subject to table-level `CHECK` constraints on `name`, `email`, `message`, and `status`.
  - **Select / Update / Delete Policies:** Denied by default for `anon` (no public policies created). Only `service_role` (or a future authenticated admin policy) can read, update `status`, or delete messages.
- **Data Validation:** Both client-side validation in `Contact.jsx` and database-level `CHECK` constraints enforce non-empty trimmed inputs, email format, and maximum payload lengths (`120` chars name, `254` chars email, `5000` chars message).
- **Credential Hygiene:** Only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are exposed to the Vite frontend; `service_role` keys are never bundled or committed.

## 5. Indexing & Scalability Strategy
- **Primary Key Index:** Automatic B-tree index on `id` (`uuid`).
- **Triage Index:** `CREATE INDEX idx_contact_messages_status_created_at ON public.contact_messages (status, created_at DESC);` supports fast filtering by inquiry status ordered newest-first in the Supabase Dashboard or future admin panel.
- **Scalability:** Expected write volume is low-to-moderate portfolio inquiries. `text` + `CHECK` constraints follow PostgreSQL best practices (avoiding `varchar(n)` resize locks), and `timestamptz` ensures timezone-safe ordering.

## 6. Design Decisions & Rationale
- **Write-Only `anon` RLS Pattern:** Keeping `SELECT` disabled for `anon` prevents anonymous callers from reading other visitors' emails or messages, while still allowing direct form submission from the static frontend. Importantly, client code must call `.insert([...])` **without** `.select()` so PostgREST does not attempt a `RETURNING *` read that would trigger an RLS `SELECT` denial.
- **`text` with `CHECK` Constraints over `varchar(n)`:** Aligns with PostgreSQL best practices so length limits can be adjusted cleanly without rewriting table storage.
- **Status Column Included Upfront:** Adding `status` (`'new' | 'read' | 'archived'`) with default `'new'` enables immediate triage in Supabase Table Editor and future-proofs an optional Admin Dashboard spec.
