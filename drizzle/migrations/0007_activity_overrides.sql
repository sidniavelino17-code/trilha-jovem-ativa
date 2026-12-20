-- Editable presentation overrides for existing dynamics and games.
-- The original catalogue remains in source code as the fallback.
create table if not exists public.activity_overrides (
  activity_id text primary key,
  title varchar(160) not null check (char_length(trim(title)) >= 3),
  summary varchar(900) not null check (char_length(trim(summary)) >= 3),
  people varchar(120) not null check (char_length(trim(people)) >= 2),
  duration varchar(80) not null check (char_length(trim(duration)) >= 2),
  objective varchar(1600) not null check (char_length(trim(objective)) >= 3),
  materials varchar(1200) not null check (char_length(trim(materials)) >= 3),
  free varchar(1200) not null check (char_length(trim(free)) >= 3),
  steps text[] not null check (cardinality(steps) > 0),
  tip varchar(1600) not null check (char_length(trim(tip)) >= 3),
  updated_by uuid not null references auth.users(id) on delete restrict,
  updated_at timestamptz not null default now()
);

alter table public.activity_overrides enable row level security;

drop policy if exists "Authenticated members can read activity overrides" on public.activity_overrides;
create policy "Authenticated members can read activity overrides"
  on public.activity_overrides for select to authenticated
  using (true);

drop policy if exists "Admins can manage activity overrides" on public.activity_overrides;
create policy "Admins can manage activity overrides"
  on public.activity_overrides for all to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

create index if not exists activity_overrides_updated_at_idx
  on public.activity_overrides(updated_at desc);
