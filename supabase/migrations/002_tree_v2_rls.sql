-- TREE v2 Migration (002): User-owned progress & profile tables with strict Row Level Security.
-- Does not drop or alter any existing v1 tables.

create table if not exists public.tree_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Builder',
  xp integer not null default 0 check (xp >= 0),
  streak_days integer not null default 0 check (streak_days >= 0),
  streak_freezes integer not null default 1 check (streak_freezes >= 0),
  last_active_date date,
  daily_quest_done_date date,
  updated_at timestamptz not null default now()
);

create table if not exists public.tree_lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  node_id text not null,
  stars integer not null default 1 check (stars between 1 and 3),
  completed_at timestamptz not null default now(),
  primary key (user_id, node_id)
);

-- Enable Row Level Security
alter table public.tree_profiles enable row level security;
alter table public.tree_lesson_progress enable row level security;

-- Users can read and write ONLY their own private rows
create policy "Users can view own tree_profiles"
  on public.tree_profiles for select
  using (auth.uid() = user_id);

create policy "Users can insert own tree_profiles"
  on public.tree_profiles for insert
  with check (auth.uid() = user_id);

create policy "Users can update own tree_profiles"
  on public.tree_profiles for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can view own tree_lesson_progress"
  on public.tree_lesson_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own tree_lesson_progress"
  on public.tree_lesson_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own tree_lesson_progress"
  on public.tree_lesson_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
