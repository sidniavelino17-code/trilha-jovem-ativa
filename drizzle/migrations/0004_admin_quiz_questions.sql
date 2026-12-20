create table public.admin_quiz_questions (
  id uuid primary key default gen_random_uuid(),
  question text not null check (char_length(trim(question)) between 8 and 500),
  options text[] not null check (array_length(options, 1) = 4),
  answer smallint not null check (answer between 0 and 3),
  category text not null check (category in ('Conhecimentos gerais', 'Bíblia', 'Pegadinhas')),
  difficulty text not null check (difficulty in ('Fácil', 'Médio', 'Difícil')),
  reference text,
  explanation text not null check (char_length(trim(explanation)) between 3 and 1200),
  reflection text,
  active boolean not null default true,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index admin_quiz_questions_active_category_idx
  on public.admin_quiz_questions(active, category);
alter table public.admin_quiz_questions enable row level security;
grant select, insert, update on public.admin_quiz_questions to authenticated;
create policy admin_quiz_questions_read_active_or_admin
  on public.admin_quiz_questions for select to authenticated
  using (active = true or public.has_role((select auth.uid()), 'admin'));
create policy admin_quiz_questions_insert_admin
  on public.admin_quiz_questions for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and public.has_role((select auth.uid()), 'admin')
  );
create policy admin_quiz_questions_update_admin
  on public.admin_quiz_questions for update to authenticated
  using (public.has_role((select auth.uid()), 'admin'))
  with check (public.has_role((select auth.uid()), 'admin'));
