create table if not exists public.app_feature_flags (
  key text primary key,
  enabled boolean not null default false,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

insert into public.app_feature_flags (key, enabled)
values ('meeting_assistant', false)
on conflict (key) do nothing;

alter table public.app_feature_flags enable row level security;

revoke all on table public.app_feature_flags from anon;
grant select, insert, update on table public.app_feature_flags to authenticated;
grant all on table public.app_feature_flags to service_role;

drop policy if exists "Authenticated users can read feature flags" on public.app_feature_flags;
create policy "Authenticated users can read feature flags"
  on public.app_feature_flags for select
  to authenticated
  using (true);

drop policy if exists "Admins can insert feature flags" on public.app_feature_flags;
create policy "Admins can insert feature flags"
  on public.app_feature_flags for insert
  to authenticated
  with check (public.has_role(auth.uid(), 'admin'));

drop policy if exists "Admins can update feature flags" on public.app_feature_flags;
create policy "Admins can update feature flags"
  on public.app_feature_flags for update
  to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));
