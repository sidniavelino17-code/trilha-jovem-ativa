-- Administrative audit trail for content changes in the existing Lovable Cloud database.
create table public.admin_change_logs (
  id bigint generated always as identity primary key,
  actor_id uuid not null references auth.users(id) on delete restrict,
  action text not null check (action in ('insert', 'update', 'delete')),
  entity_type text not null,
  entity_id text not null,
  label text not null,
  created_at timestamptz not null default now()
);

create index admin_change_logs_created_at_idx
  on public.admin_change_logs(created_at desc);
create index admin_change_logs_actor_id_idx
  on public.admin_change_logs(actor_id, created_at desc);

alter table public.admin_change_logs enable row level security;
grant select, insert on public.admin_change_logs to authenticated;

create policy admin_change_logs_read_admin
  on public.admin_change_logs for select to authenticated
  using (public.has_role((select auth.uid()), 'admin'));

create policy admin_change_logs_insert_admin
  on public.admin_change_logs for insert to authenticated
  with check (
    actor_id = (select auth.uid())
    and public.has_role((select auth.uid()), 'admin')
  );

create or replace function public.capture_admin_content_change()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
declare
  changed_row jsonb;
  change_action text;
  record_id text;
  record_label text;
begin
  if tg_op = 'DELETE' then
    changed_row := to_jsonb(old);
    change_action := 'delete';
  elsif tg_op = 'UPDATE' then
    changed_row := to_jsonb(new);
    change_action := 'update';
  else
    changed_row := to_jsonb(new);
    change_action := 'insert';
  end if;

  record_id := coalesce(
    changed_row ->> 'activity_id',
    changed_row ->> 'challenge_id',
    changed_row ->> 'tip_id',
    changed_row ->> 'user_id',
    changed_row ->> 'id'
  );
  record_label := coalesce(
    nullif(changed_row ->> 'title', ''),
    nullif(changed_row ->> 'question', ''),
    case
      when nullif(changed_row ->> 'material_id', '') is not null
        then (changed_row ->> 'material_id') || ' (' || coalesce(changed_row ->> 'scope', 'acesso') || ')'
      else null
    end,
    'Registro ' || coalesce(record_id, 'sem identificador')
  );

  insert into public.admin_change_logs (
    actor_id, action, entity_type, entity_id, label
  ) values (
    (select auth.uid()), change_action, tg_table_name, coalesce(record_id, 'unknown'), record_label
  );

  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

create trigger audit_announcements_changes
  after insert or update or delete on public.announcements
  for each row execute function public.capture_admin_content_change();
create trigger audit_quiz_question_changes
  after insert or update or delete on public.admin_quiz_questions
  for each row execute function public.capture_admin_content_change();
create trigger audit_faith_tip_changes
  after insert or update or delete on public.faith_tip_overrides
  for each row execute function public.capture_admin_content_change();
create trigger audit_daily_challenge_changes
  after insert or update or delete on public.daily_challenge_overrides
  for each row execute function public.capture_admin_content_change();
create trigger audit_activity_override_changes
  after insert or update or delete on public.activity_overrides
  for each row execute function public.capture_admin_content_change();

create trigger audit_member_permission_changes
  after insert or update or delete on public.material_access
  for each row execute function public.capture_admin_content_change();
