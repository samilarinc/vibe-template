-- Example table: every signed-in user keeps their own notes.
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste this file > Run.

create table public.notes (
    id uuid primary key default gen_random_uuid(),
    -- Filled in by the database from the session; the app never sends it.
    user_id uuid not null default auth.uid() references auth.users on delete cascade,
    text text not null check (length(text) between 1 and 2000),
    created_at timestamptz not null default now()
);

create index notes_user on public.notes (user_id, created_at desc);

-- Row Level Security: without these policies nobody can read or write the table through the app,
-- with them everybody reaches only their own rows. Every new table needs the same treatment.
alter table public.notes enable row level security;

create policy "own notes: read" on public.notes
    for select to authenticated using (user_id = auth.uid());

create policy "own notes: add" on public.notes
    for insert to authenticated with check (user_id = auth.uid());

create policy "own notes: delete" on public.notes
    for delete to authenticated using (user_id = auth.uid());
