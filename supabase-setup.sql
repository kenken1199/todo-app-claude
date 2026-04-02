-- ============================================
-- Supabase セットアップSQL
-- ダッシュボード > SQL Editor で実行してください
-- ============================================

-- 1. todos テーブル作成
create table if not exists public.todos (
  id           uuid        default gen_random_uuid() primary key,
  user_id      uuid        references auth.users(id) on delete cascade not null,
  title        text        not null,
  is_completed boolean     default false not null,
  created_at   timestamptz default now() not null
);

-- 2. Row Level Security を有効化
alter table public.todos enable row level security;

-- 3. ポリシー: 自分のTodoのみ読み書き可能
create policy "Users can view own todos"
  on public.todos for select
  using (auth.uid() = user_id);

create policy "Users can insert own todos"
  on public.todos for insert
  with check (auth.uid() = user_id);

create policy "Users can update own todos"
  on public.todos for update
  using (auth.uid() = user_id);

create policy "Users can delete own todos"
  on public.todos for delete
  using (auth.uid() = user_id);

-- 4. インデックス (パフォーマンス向上)
create index if not exists todos_user_id_idx on public.todos(user_id);
create index if not exists todos_created_at_idx on public.todos(created_at desc);
