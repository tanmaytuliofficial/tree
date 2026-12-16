-- TREE — The Living World (HackLab)
-- PostgreSQL / Supabase Schema for Students, Regions, Chapters, Levels, Activities, XP, Achievements, Progress & Daily Quests

create extension if not exists "pgcrypto";

-- 1. Students / Player Profiles
create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique,
  display_name text not null default 'Explorer',
  avatar_color text not null default '#3b82f6',
  xp integer not null default 0,
  level_rank integer not null default 1,
  hearts integer not null default 5,
  max_hearts integer not null default 5,
  streak_days integer not null default 1,
  last_active_date date default current_date,
  seeds integer not null default 3,
  fruits integer not null default 0,
  tree_growth_stage integer not null default 1,
  sound_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Learning Regions
create table if not exists public.learning_regions (
  id text primary key,
  title text not null,
  subtitle text not null,
  description text not null,
  order_index integer not null,
  is_unlocked_by_default boolean not null default false,
  theme_primary text not null,
  theme_accent text not null
);

-- 3. Chapters
create table if not exists public.chapters (
  id text primary key,
  region_id text not null references public.learning_regions(id) on delete cascade,
  title text not null,
  story_summary text not null,
  order_index integer not null,
  reward_fruit_name text
);

-- 4. Levels
create table if not exists public.levels (
  id text primary key,
  chapter_id text not null references public.chapters(id) on delete cascade,
  region_id text not null references public.learning_regions(id) on delete cascade,
  level_number integer not null,
  title text not null,
  node_type text not null check (node_type in ('lesson', 'experiment', 'quiz', 'boss', 'project', 'checkpoint')),
  learning_objective text not null,
  xp_reward integer not null default 50,
  seed_reward integer not null default 1,
  map_x numeric not null,
  map_y numeric not null
);

-- 5. Activities
create table if not exists public.activities (
  id text primary key,
  level_id text not null references public.levels(id) on delete cascade,
  order_index integer not null,
  activity_type text not null check (
    activity_type in (
      'multiple_choice',
      'drag_drop',
      'match_component',
      'arrange_sequence',
      'find_mistake',
      'circuit_breadboard',
      'code_completion',
      'predict_output',
      'debugging',
      'practical_project'
    )
  ),
  prompt text not null,
  payload jsonb not null default '{}'::jsonb
);

-- 6. Player Progress
create table if not exists public.player_progress (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  level_id text not null references public.levels(id) on delete cascade,
  status text not null check (status in ('locked', 'available', 'current', 'completed')),
  stars integer not null default 0 check (stars between 0 and 3),
  best_score integer not null default 0,
  completed_at timestamptz,
  unique (student_id, level_id)
);

-- 7. Achievements & Badges
create table if not exists public.achievements (
  id text primary key,
  title text not null,
  description text not null,
  icon_name text not null,
  xp_bonus integer not null default 25
);

create table if not exists public.student_achievements (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  achievement_id text not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  unique (student_id, achievement_id)
);

-- 8. XP Ledger
create table if not exists public.xp_events (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  source text not null,
  amount integer not null,
  created_at timestamptz not null default now()
);

-- 9. Daily Quests
create table if not exists public.daily_quests (
  id text primary key,
  title text not null,
  description text not null,
  target_count integer not null default 1,
  xp_reward integer not null default 30,
  seed_reward integer not null default 2
);

create table if not exists public.student_daily_quests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  quest_id text not null references public.daily_quests(id) on delete cascade,
  quest_date date not null default current_date,
  progress_count integer not null default 0,
  completed boolean not null default false,
  unique (student_id, quest_id, quest_date)
);
