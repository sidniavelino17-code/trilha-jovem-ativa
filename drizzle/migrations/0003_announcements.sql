create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title varchar(100) not null,
  body varchar(1200) not null,
  published boolean not null default true,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);
create index announcements_published_created_at_idx
  on public.announcements(published, created_at desc);
alter table public.announcements enable row level security;
grant select, insert, update, delete on public.announcements to authenticated;
create policy announcements_read_published_or_admin
  on public.announcements for select to authenticated
  using (published = true or public.has_role((select auth.uid()), 'admin'));
create policy announcements_insert_admin
  on public.announcements for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and public.has_role((select auth.uid()), 'admin')
  );
create policy announcements_update_admin
  on public.announcements for update to authenticated
  using (public.has_role((select auth.uid()), 'admin'))
  with check (public.has_role((select auth.uid()), 'admin'));
create policy announcements_delete_admin
  on public.announcements for delete to authenticated
  using (public.has_role((select auth.uid()), 'admin'));
