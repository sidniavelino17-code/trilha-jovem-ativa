create table public.faith_tip_overrides (
  tip_id smallint primary key check (tip_id between 1 and 50),
  title text not null check (char_length(trim(title)) between 3 and 160),
  summary text not null check (char_length(trim(summary)) between 3 and 900),
  reflection text not null check (char_length(trim(reflection)) between 3 and 600),
  action text not null check (char_length(trim(action)) between 3 and 600),
  reference text,
  updated_by uuid not null references auth.users(id) on delete restrict,
  updated_at timestamptz not null default now()
);
alter table public.faith_tip_overrides enable row level security;
grant select, insert, update on public.faith_tip_overrides to authenticated;
create policy faith_tip_overrides_read_authenticated
  on public.faith_tip_overrides for select to authenticated
  using (true);
create policy faith_tip_overrides_insert_admin
  on public.faith_tip_overrides for insert to authenticated
  with check (
    updated_by = (select auth.uid())
    and public.has_role((select auth.uid()), 'admin')
  );
create policy faith_tip_overrides_update_admin
  on public.faith_tip_overrides for update to authenticated
  using (public.has_role((select auth.uid()), 'admin'))
  with check (
    updated_by = (select auth.uid())
    and public.has_role((select auth.uid()), 'admin')
  );
