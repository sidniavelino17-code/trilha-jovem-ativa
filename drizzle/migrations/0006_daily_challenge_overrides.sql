create table public.daily_challenge_overrides (
  challenge_id smallint primary key check (challenge_id between 1 and 14),
  title text not null check (char_length(trim(title)) between 3 and 160),
  theme text not null check (char_length(trim(theme)) between 3 and 120),
  verse text not null check (char_length(trim(verse)) between 3 and 160),
  reflection text not null check (char_length(trim(reflection)) between 3 and 900),
  action text not null check (char_length(trim(action)) between 3 and 700),
  prayer text not null check (char_length(trim(prayer)) between 3 and 700),
  updated_by uuid not null references auth.users(id) on delete restrict,
  updated_at timestamptz not null default now()
);
alter table public.daily_challenge_overrides enable row level security;
grant select, insert, update on public.daily_challenge_overrides to authenticated;
create policy daily_challenge_overrides_read_authenticated
  on public.daily_challenge_overrides for select to authenticated
  using (true);
create policy daily_challenge_overrides_insert_admin
  on public.daily_challenge_overrides for insert to authenticated
  with check (
    updated_by = (select auth.uid())
    and public.has_role((select auth.uid()), 'admin')
  );
create policy daily_challenge_overrides_update_admin
  on public.daily_challenge_overrides for update to authenticated
  using (public.has_role((select auth.uid()), 'admin'))
  with check (
    updated_by = (select auth.uid())
    and public.has_role((select auth.uid()), 'admin')
  );
