-- TodoLog 테이블 생성 스크립트
-- Supabase 대시보드 → SQL Editor → New query 에 전부 붙여넣고 Run

create table if not exists public.todos (
  id          bigint generated always as identity primary key,
  title       text not null check (char_length(title) between 1 and 100),
  memo        text not null default '',
  priority    text not null default 'medium' check (priority in ('high', 'medium', 'low')),
  due_date    date,
  done        boolean not null default false,
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- 앱(로그인 사용자)이 Data API 로 이 테이블에 접근할 수 있게 허용
grant select, insert, update, delete on public.todos to authenticated;

-- 권한 규칙: 할 일은 개인 데이터 → 본인 것만 조회/등록/수정/삭제
alter table public.todos enable row level security;

drop policy if exists "todos: select own" on public.todos;
create policy "todos: select own"
  on public.todos for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "todos: insert own" on public.todos;
create policy "todos: insert own"
  on public.todos for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "todos: update own" on public.todos;
create policy "todos: update own"
  on public.todos for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "todos: delete own" on public.todos;
create policy "todos: delete own"
  on public.todos for delete to authenticated
  using (auth.uid() = user_id);
