-- Migration: Create public.contact_messages table with constraints, index, and RLS
-- Spec: FEAT-005 | Docs: docs/database/architecture.md

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  constraint contact_messages_name_length_chk
    check (char_length(btrim(name)) between 1 and 120),
  constraint contact_messages_email_chk
    check (
      char_length(btrim(email)) between 3 and 254
      and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    ),
  constraint contact_messages_message_length_chk
    check (char_length(btrim(message)) between 1 and 5000),
  constraint contact_messages_status_chk
    check (status in ('new', 'read', 'archived'))
);

create index if not exists idx_contact_messages_status_created_at
  on public.contact_messages (status, created_at desc);

alter table public.contact_messages enable row level security;

-- Write-only policy for public visitors (anon + authenticated).
-- No public SELECT, UPDATE, or DELETE policies so inquiries remain private.
create policy "Allow public contact message inserts"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);
