-- Leaderboard schema for ROT.
-- Run this in the Supabase SQL editor (or via the CLI) to create the table
-- and the row-level security policies the anon key needs.

create table if not exists public.leaderboard (
  id              bigint generated always as identity primary key,
  player_name     text        not null,
  mission_id      integer     not null,
  score           integer     not null,
  completion_time numeric     not null, -- seconds to finish the mission
  created_at      timestamptz not null default now()
);

-- Fast "top scores for a mission" lookups.
create index if not exists leaderboard_mission_score_idx
  on public.leaderboard (mission_id, score desc);

-- Row-level security: enable, then explicitly allow public read + insert.
alter table public.leaderboard enable row level security;

-- Anyone (anon key) may read the leaderboard.
drop policy if exists "leaderboard public read" on public.leaderboard;
create policy "leaderboard public read"
  on public.leaderboard
  for select
  using (true);

-- Anyone (anon key) may submit a score.
-- Light validation: non-empty name, non-negative score/time.
drop policy if exists "leaderboard public insert" on public.leaderboard;
create policy "leaderboard public insert"
  on public.leaderboard
  for insert
  with check (
    char_length(player_name) between 1 and 32
    and score >= 0
    and completion_time >= 0
  );

-- Note: no update/delete policies, so the anon key cannot modify or remove rows.
