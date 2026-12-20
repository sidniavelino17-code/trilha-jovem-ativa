create table public.member_activity_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  event_type text not null check (event_type in ('dynamic_completed','quiz_completed','tip_read','daily_challenge_completed','pao_nosso_read')),
  reference_id text not null default '',
  created_at timestamptz not null default now()
);
create index member_activity_events_created_at_idx on public.member_activity_events(created_at desc);
create index member_activity_events_type_idx on public.member_activity_events(event_type, created_at desc);
alter table public.member_activity_events enable row level security;
grant select, insert on public.member_activity_events to authenticated;
grant usage, select on sequence public.member_activity_events_id_seq to authenticated;
create policy member_activity_insert_own on public.member_activity_events
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy member_activity_read_own_or_admin on public.member_activity_events
  for select to authenticated using (
    user_id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin')
  );
